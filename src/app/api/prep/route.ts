import { getCurrentUser } from "@/lib/auth";
import { aiConfigured, callModel, parseJsonLoose } from "@/lib/ai";
import {
  buildPrepPrompt,
  DURATIONS,
  GRADES,
  normalizeLesson,
  offlinePlan,
  type PrepMeta,
} from "@/lib/prep";
import { clientIp, hitLimit, tooManyResponse } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const SYSTEM_PROMPT = `أنتِ خبيرة مناهج وطرائق تدريس في مدارس التعليم المجتمعي في مصر: فصل واحد يضم صفوفًا مختلفة المستويات تُدرَّس معًا في حصة واحدة، وموارد قليلة، وأطفال بعضهم متأخر تعليميًا.
- اكتبي بالعربية الفصحى الميسّرة وبصيغة المؤنث.
- الأنشطة واقعية بخامات بسيطة متاحة في القرى.
- لا تذكري أسماء أطفال ولا تطلبي بيانات شخصية.
- أخرجي JSON صحيحًا فقط بلا أي نص خارجه.`;

export async function POST(req: Request) {
  const sessionUser = await getCurrentUser().catch(() => null);
  if (!sessionUser) {
    return Response.json({ error: "سجّلي الدخول أولًا لاستخدام الأداة." }, { status: 401 });
  }
  const ip = clientIp(req);
  try {
    const limit = await hitLimit(`prep:${ip}`, 40, 60 * 60 * 1000);
    if (limit.limited) return tooManyResponse(limit.retryAfterSec);
  } catch {
    // لو تعطّل جدول الحدود لا نوقف المولّد.
  }

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "طلب غير صالح" }, { status: 400 });

  const lesson = String(body.lesson ?? "").trim().slice(0, 120);
  const subject = String(body.subject ?? "").trim().slice(0, 60);
  const rawGrades = Array.isArray(body.grades) ? body.grades : [];
  const grades = GRADES.filter((g) => rawGrades.map(String).includes(g));
  const durationRaw = Number(body.duration);
  const duration = DURATIONS.includes(durationRaw) ? durationRaw : 45;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(body.date ?? "")) ? String(body.date) : "";
  const notes = String(body.notes ?? "").trim().slice(0, 800);

  if (lesson.length < 2) return Response.json({ error: "اكتبي عنوان الدرس أولًا" }, { status: 400 });
  if (!subject) return Response.json({ error: "اختاري المادة" }, { status: 400 });
  if (!grades.length) return Response.json({ error: "اختاري صفًا واحدًا على الأقل" }, { status: 400 });

  const meta: PrepMeta = { lesson, subject, grades, duration, date, notes };

  if (!aiConfigured()) {
    return Response.json({
      plan: offlinePlan(meta),
      provider: "offline",
      warning: "لم يُضبط مفتاح الذكاء الاصطناعي في الخادم، فعرضنا قالبًا منظّمًا للتعبئة اليدوية بدل التحضير المولّد.",
    });
  }

  try {
    const { text, provider } = await callModel({ system: SYSTEM_PROMPT, user: buildPrepPrompt(meta), json: true });
    const parsed = parseJsonLoose(text);
    if (!parsed || typeof parsed !== "object") {
      return Response.json({ error: "لم يصل التحضير بشكل صحيح. أعيدي المحاولة." }, { status: 502 });
    }
    return Response.json({ plan: normalizeLesson(parsed, meta), provider });
  } catch (err) {
    console.error("[prep]", err);
    return Response.json({
      plan: offlinePlan(meta),
      provider: "offline",
      warning: "تعذّر الاتصال بخدمة الذكاء الاصطناعي، فعرضنا قالبًا منظّمًا للتعبئة اليدوية.",
    });
  }
}
