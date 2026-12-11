import { db } from "@/db";
import { controlExams, controlMarks, controlSettings, controlStudents } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { CONTROL_GRADES, CONTROL_SUBJECTS, CONTROL_TERMS, type ControlData } from "@/lib/control";
import { ensureControlSchema } from "@/lib/control-schema";
import { and, asc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

/**
 * كل بيانات الكنترول خاصة بالمعلمة المسجّلة دخولها.
 * لا يوجد أي معامل user_id في الطلب: الهوية تأتي من الجلسة فقط،
 * وكل استعلام مقيّد بها. لا تُستخدم هذه البيانات في أي صفحة عامة أو بحث.
 */

const rate = new Map<number, number[]>();
function tooFast(userId: number) {
  const now = Date.now();
  const arr = (rate.get(userId) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  rate.set(userId, arr);
  return arr.length > 120;
}

async function load(userId: number): Promise<ControlData> {
  const [settingsRows, studentRows, examRows, markRows] = await Promise.all([
    db.select().from(controlSettings).where(eq(controlSettings.userId, userId)).limit(1),
    db.select().from(controlStudents).where(eq(controlStudents.userId, userId)).orderBy(asc(controlStudents.grade), asc(controlStudents.name)),
    db.select().from(controlExams).where(eq(controlExams.userId, userId)).orderBy(asc(controlExams.grade), asc(controlExams.id)),
    db.select().from(controlMarks).where(eq(controlMarks.userId, userId)),
  ]);
  const settings = settingsRows[0];
  return {
    settings: {
      schoolName: settings?.schoolName ?? "",
      academicYear: settings?.academicYear ?? "",
      term: settings?.term ?? CONTROL_TERMS[0],
      open: settings?.open ?? true,
    },
    students: studentRows.map((s) => ({ id: s.id, name: s.name, grade: s.grade })),
    exams: examRows.map((e) => ({
      id: e.id,
      name: e.name,
      subject: e.subject,
      grade: e.grade,
      maxScore: e.maxScore,
      examDate: e.examDate,
      term: e.term,
    })),
    marks: markRows.map((m) => ({ examId: m.examId, studentId: m.studentId, score: m.score })),
  };
}

const text = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const int = (v: unknown) => Number.parseInt(String(v ?? ""), 10);
const gradeOf = (v: unknown) => {
  const n = int(v);
  return CONTROL_GRADES.some((g) => g.value === n) ? n : 1;
};

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "غير مصرح" }, { status: 401 });
  await ensureControlSchema();
  return Response.json(await load(user.id));
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "غير مصرح" }, { status: 401 });
  if (tooFast(user.id)) return Response.json({ error: "تعديلات كثيرة في وقت قصير، انتظري لحظة." }, { status: 429 });
  await ensureControlSchema();

  const body = (await req.json().catch(() => null)) as { action?: string; payload?: Record<string, unknown> } | null;
  const action = String(body?.action ?? "");
  const p = body?.payload ?? {};

  try {
    switch (action) {
      case "settings.save": {
        const values = {
          schoolName: text(p.schoolName, 120),
          academicYear: text(p.academicYear, 40),
          term: CONTROL_TERMS.includes(text(p.term, 40)) ? text(p.term, 40) : CONTROL_TERMS[0],
          open: typeof p.open === "boolean" ? p.open : true,
          updatedAt: new Date(),
        };
        await db
          .insert(controlSettings)
          .values({ userId: user.id, ...values })
          .onConflictDoUpdate({ target: controlSettings.userId, set: values });
        break;
      }
      case "control.toggle": {
        const [current] = await db.select().from(controlSettings).where(eq(controlSettings.userId, user.id)).limit(1);
        const next = !(current?.open ?? true);
        await db
          .insert(controlSettings)
          .values({ userId: user.id, open: next, updatedAt: new Date() })
          .onConflictDoUpdate({ target: controlSettings.userId, set: { open: next, updatedAt: new Date() } });
        break;
      }
      case "student.add": {
        const name = text(p.name, 60);
        if (name.length < 2) return Response.json({ error: "اكتبي اسم التلميذ" }, { status: 400 });
        await db.insert(controlStudents).values({ userId: user.id, name, grade: gradeOf(p.grade) });
        break;
      }
      case "student.update": {
        const id = int(p.id);
        const name = text(p.name, 60);
        if (!id || name.length < 2) return Response.json({ error: "بيانات غير صالحة" }, { status: 400 });
        await db
          .update(controlStudents)
          .set({ name, grade: gradeOf(p.grade) })
          .where(and(eq(controlStudents.id, id), eq(controlStudents.userId, user.id)));
        break;
      }
      case "student.delete": {
        const id = int(p.id);
        if (!id) return Response.json({ error: "بيانات غير صالحة" }, { status: 400 });
        await db.delete(controlStudents).where(and(eq(controlStudents.id, id), eq(controlStudents.userId, user.id)));
        break;
      }
      case "exam.add":
      case "exam.update": {
        const name = text(p.name, 80);
        const subject = text(p.subject, 60) || CONTROL_SUBJECTS[0];
        const maxScore = Math.min(1000, Math.max(1, int(p.maxScore) || 100));
        const examDate = /^\d{4}-\d{2}-\d{2}$/.test(String(p.date ?? "")) ? String(p.date) : "";
        const term = CONTROL_TERMS.includes(text(p.term, 40)) ? text(p.term, 40) : CONTROL_TERMS[0];
        if (name.length < 2) return Response.json({ error: "اكتبي اسم الاختبار" }, { status: 400 });
        if (action === "exam.add") {
          await db.insert(controlExams).values({ userId: user.id, name, subject, grade: gradeOf(p.grade), maxScore, examDate, term });
        } else {
          const id = int(p.id);
          if (!id) return Response.json({ error: "بيانات غير صالحة" }, { status: 400 });
          await db
            .update(controlExams)
            .set({ name, subject, grade: gradeOf(p.grade), maxScore, examDate, term })
            .where(and(eq(controlExams.id, id), eq(controlExams.userId, user.id)));
        }
        break;
      }
      case "exam.delete": {
        const id = int(p.id);
        if (!id) return Response.json({ error: "بيانات غير صالحة" }, { status: 400 });
        await db.delete(controlExams).where(and(eq(controlExams.id, id), eq(controlExams.userId, user.id)));
        break;
      }
      case "mark.set": {
        const examId = int(p.examId);
        const studentId = int(p.studentId);
        const score = int(p.score);
        if (!examId || !studentId || Number.isNaN(score) || score < 0) {
          return Response.json({ error: "درجة غير صالحة" }, { status: 400 });
        }
        const [exam] = await db
          .select()
          .from(controlExams)
          .where(and(eq(controlExams.id, examId), eq(controlExams.userId, user.id)))
          .limit(1);
        const [student] = await db
          .select()
          .from(controlStudents)
          .where(and(eq(controlStudents.id, studentId), eq(controlStudents.userId, user.id)))
          .limit(1);
        if (!exam || !student) return Response.json({ error: "الاختبار أو التلميذ غير موجود" }, { status: 404 });
        const [settings] = await db.select().from(controlSettings).where(eq(controlSettings.userId, user.id)).limit(1);
        if (settings && !settings.open) return Response.json({ error: "الكنترول مغلق. افتحيه أولًا لإدخال الدرجات." }, { status: 409 });
        const safeScore = Math.min(exam.maxScore, Math.max(0, score));
        await db
          .insert(controlMarks)
          .values({ userId: user.id, examId, studentId, score: safeScore, updatedAt: new Date() })
          .onConflictDoUpdate({
            target: [controlMarks.examId, controlMarks.studentId],
            set: { score: safeScore, updatedAt: new Date() },
          });
        break;
      }
      default:
        return Response.json({ error: "طلب غير معروف" }, { status: 400 });
    }
  } catch (err) {
    console.error("[control]", err);
    return Response.json({ error: "تعذّر تنفيذ العملية. حاولي مرة أخرى." }, { status: 500 });
  }

  return Response.json(await load(user.id));
}
