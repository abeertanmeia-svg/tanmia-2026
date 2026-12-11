import { db } from "@/db";
import { videoComments, videoLessons } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { VIDEO_GRADES, VIDEO_SUBJECTS, parseVideo, type VideoComment, type VideoLesson } from "@/lib/videos";
import { ensureVideoSchema } from "@/lib/videos-schema";
import { and, asc, count, desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

/**
 * «فصلنا» — قناة دروس المنهج بالفيديو.
 * التصفح متاح للجميع (الدروس المعتمدة فقط)، أما الإضافة والتعليق فيحتاجان حساب معلمة.
 * الدرس لا يظهر لأحد غير صاحبته والمسؤولة قبل اعتماد المسؤولة.
 */

const rate = new Map<number, number[]>();
function tooFast(userId: number) {
  const now = Date.now();
  const arr = (rate.get(userId) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  rate.set(userId, arr);
  return arr.length > 60;
}

function clean(value: unknown, max: number) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

type Row = typeof videoLessons.$inferSelect;

function toLesson(row: Row, comments = 0): VideoLesson {
  return {
    id: row.id,
    title: row.title,
    grade: row.grade,
    subject: row.subject,
    description: row.description,
    videoUrl: row.videoUrl,
    platform: row.platform,
    authorName: row.authorName,
    status: (row.status as VideoLesson["status"]) ?? "pending",
    comments,
    createdAt: row.createdAt.toISOString(),
  };
}

async function commentCounts() {
  const rows = await db
    .select({ lessonId: videoComments.lessonId, n: count() })
    .from(videoComments)
    .groupBy(videoComments.lessonId);
  const map = new Map<number, number>();
  for (const r of rows) map.set(r.lessonId, Number(r.n));
  return map;
}

export async function GET(req: Request) {
  await ensureVideoSchema();
  const user = await getCurrentUser();
  const url = new URL(req.url);
  const idParam = url.searchParams.get("id");

  if (idParam) {
    const id = Number(idParam);
    if (!Number.isInteger(id) || id <= 0) return Response.json({ error: "درس غير موجود" }, { status: 404 });
    const [lesson] = await db.select().from(videoLessons).where(eq(videoLessons.id, id)).limit(1);
    if (!lesson) return Response.json({ error: "درس غير موجود" }, { status: 404 });
    const isOwner = user?.id === lesson.authorId;
    const isAdmin = user?.role === "admin";
    if (lesson.status !== "approved" && !isOwner && !isAdmin) {
      return Response.json({ error: "الدرس بانتظار موافقة المسؤولة" }, { status: 403 });
    }
    const rows = await db
      .select()
      .from(videoComments)
      .where(eq(videoComments.lessonId, id))
      .orderBy(asc(videoComments.createdAt));
    const comments: VideoComment[] = rows.map((c) => ({
      id: c.id,
      lessonId: c.lessonId,
      authorName: c.authorName,
      text: c.text,
      createdAt: c.createdAt.toISOString(),
    }));
    return Response.json({ lesson: toLesson(lesson, comments.length), comments });
  }

  const counts = await commentCounts();
  const approvedRows = await db
    .select()
    .from(videoLessons)
    .where(eq(videoLessons.status, "approved"))
    .orderBy(desc(videoLessons.createdAt))
    .limit(300);
  const lessons = approvedRows.map((r) => toLesson(r, counts.get(r.id) ?? 0));

  let mine: VideoLesson[] = [];
  let pending: VideoLesson[] = [];
  if (user) {
    if (user.role === "admin") {
      const rows = await db
        .select()
        .from(videoLessons)
        .where(eq(videoLessons.status, "pending"))
        .orderBy(desc(videoLessons.createdAt))
        .limit(200);
      pending = rows.map((r) => toLesson(r, counts.get(r.id) ?? 0));
    }
    const ownRows = await db
      .select()
      .from(videoLessons)
      .where(and(eq(videoLessons.authorId, user.id), eq(videoLessons.status, "pending")))
      .orderBy(desc(videoLessons.createdAt))
      .limit(100);
    mine = ownRows.map((r) => toLesson(r, counts.get(r.id) ?? 0));
  }

  return Response.json({
    lessons,
    mine,
    pending,
    isAdmin: user?.role === "admin",
    signedIn: Boolean(user),
    grades: VIDEO_GRADES,
    subjects: VIDEO_SUBJECTS,
  });
}

export async function POST(req: Request) {
  await ensureVideoSchema();
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "سجّلي الدخول أولًا" }, { status: 401 });
  if (tooFast(user.id)) return Response.json({ error: "محاولات كثيرة في وقت قصير، انتظري لحظة." }, { status: 429 });

  const body = (await req.json().catch(() => null)) as { action?: string; payload?: Record<string, unknown> } | null;
  const action = String(body?.action ?? "");
  const payload = body?.payload ?? {};

  if (action === "lesson.add") {
    const title = clean(payload.title, 160);
    const subject = clean(payload.subject, 60);
    const description = clean(payload.description, 1200);
    const grade = Number(payload.grade);
    const rawUrl = clean(payload.videoUrl, 500);
    if (title.length < 3) return Response.json({ error: "اكتبي عنوان الدرس" }, { status: 400 });
    if (!Number.isInteger(grade) || grade < 1 || grade > 6) return Response.json({ error: "اختاري الصف" }, { status: 400 });
    if (!VIDEO_SUBJECTS.includes(subject)) return Response.json({ error: "اختاري المادة" }, { status: 400 });
    const parsed = parseVideo(rawUrl);
    if (!parsed || !rawUrl) return Response.json({ error: "حطي رابط فيديو صحيح (يوتيوب أو فيسبوك أو درايف)" }, { status: 400 });

    const [row] = await db
      .insert(videoLessons)
      .values({
        authorId: user.id,
        authorName: user.name,
        title,
        grade,
        subject,
        videoUrl: parsed.watch ?? parsed.src ?? rawUrl,
        platform: parsed.kind,
        description,
        status: user.role === "admin" ? "approved" : "pending",
      })
      .returning();
    return Response.json({ lesson: toLesson(row) }, { status: 201 });
  }

  if (action === "lesson.review") {
    if (user.role !== "admin") return Response.json({ error: "غير مصرح" }, { status: 403 });
    const id = Number(payload.id);
    const approve = payload.approve === true;
    if (!Number.isInteger(id)) return Response.json({ error: "درس غير موجود" }, { status: 404 });
    const [row] = await db
      .update(videoLessons)
      .set({ status: approve ? "approved" : "rejected", reviewedAt: new Date() })
      .where(eq(videoLessons.id, id))
      .returning();
    if (!row) return Response.json({ error: "درس غير موجود" }, { status: 404 });
    return Response.json({ lesson: toLesson(row) });
  }

  if (action === "comment.add") {
    const lessonId = Number(payload.lessonId);
    const text = clean(payload.text, 600);
    if (!Number.isInteger(lessonId)) return Response.json({ error: "درس غير موجود" }, { status: 404 });
    if (text.length < 2) return Response.json({ error: "اكتبي تعليقًا" }, { status: 400 });
    const [lesson] = await db.select().from(videoLessons).where(eq(videoLessons.id, lessonId)).limit(1);
    if (!lesson || lesson.status !== "approved") return Response.json({ error: "درس غير موجود" }, { status: 404 });
    const [row] = await db
      .insert(videoComments)
      .values({ lessonId, authorId: user.id, authorName: user.name, text })
      .returning();
    return Response.json(
      { comment: { id: row.id, lessonId, authorName: row.authorName, text: row.text, createdAt: row.createdAt.toISOString() } },
      { status: 201 },
    );
  }

  if (action === "lesson.delete") {
    const id = Number(payload.id);
    if (!Number.isInteger(id)) return Response.json({ error: "درس غير موجود" }, { status: 404 });
    const [lesson] = await db.select().from(videoLessons).where(eq(videoLessons.id, id)).limit(1);
    if (!lesson) return Response.json({ error: "درس غير موجود" }, { status: 404 });
    if (lesson.authorId !== user.id && user.role !== "admin") return Response.json({ error: "غير مصرح" }, { status: 403 });
    await db.delete(videoLessons).where(eq(videoLessons.id, id));
    return Response.json({ deleted: true });
  }

  return Response.json({ error: "طلب غير معروف" }, { status: 400 });
}
