import { aiConfigured, callModel, parseJsonLoose } from "@/lib/ai";
import { buildStrategyPrompt, offlineStrategy, STRATEGY_SYSTEM_PROMPT, type StrategyResult } from "@/lib/strategies";
import { clientIp, hitLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const DAILY_LIMIT = Number(process.env.STRATEGY_DAILY_LIMIT || 10);

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "طلب غير صالح" }, { status: 400 });

  const input = {
    grade: String(body.grade ?? "").trim().slice(0, 40),
    subject: String(body.subject ?? "").trim().slice(0, 60),
    lesson: String(body.lesson ?? "").trim().slice(0, 200),
  };
  if (!input.lesson) {
    return Response.json({ error: "اكتبي عنوان الدرس أو موضوعه الأول." }, { status: 400 });
  }

  // بدون مفتاح: قوالب جاهزة، والصفحة تقول للمعلمة إن التوليد الذكي غير مفعّل.
  if (!aiConfigured()) {
    return Response.json({ ...offlineStrategy(input), ai: false });
  }

  const ip = clientIp(req);
  try {
    const limit = await hitLimit(`strategies:${ip}`, DAILY_LIMIT, 24 * 60 * 60 * 1000);
    if (limit.limited) {
      const hours = Math.max(1, Math.ceil(limit.retryAfterSec / 3600));
      return Response.json(
        {
          error: `وصلتِ للحد اليومي (${DAILY_LIMIT} طلبات في اليوم). جرّبي تاني بعد ${hours} ساعة، أو استخدمي القوالب الجاهزة اللي ظاهرة على الشاشة.`,
        },
        { status: 429 },
      );
    }
  } catch {
    // لو تعطّل جدول الحدود لا نوقف الأداة.
  }

  try {
    const { text } = await callModel({
      system: STRATEGY_SYSTEM_PROMPT,
      user: buildStrategyPrompt(input),
      json: true,
    });
    const parsed = (parseJsonLoose(text) ?? {}) as Partial<StrategyResult>;
    const fallback = offlineStrategy(input);
    const result: StrategyResult = {
      ai: true,
      title: typeof parsed.title === "string" && parsed.title ? parsed.title : fallback.title,
      strategy: parsed.strategy && Array.isArray(parsed.strategy.steps) ? parsed.strategy : fallback.strategy,
      worksheet: parsed.worksheet && Array.isArray(parsed.worksheet.items) ? parsed.worksheet : fallback.worksheet,
      activities: Array.isArray(parsed.activities) && parsed.activities.length ? parsed.activities : fallback.activities,
      games: Array.isArray(parsed.games) && parsed.games.length ? parsed.games : fallback.games,
    };
    return Response.json(result);
  } catch (err) {
    // نسجّل السبب في سجلات السيرفر (بدون أي مفتاح) حتى يمكن تشخيص فشل التوليد.
    console.error("strategies: model call failed", err instanceof Error ? err.message.slice(0, 300) : "unknown");
    const fallback = offlineStrategy(input);
    return Response.json({
      ...fallback,
      ai: false,
      note: "التوليد الذكي مش متاح دلوقتي، فدي خطة جاهزة من قوالب المنصة تقدر تستخدميها وتطبعيها على طول.",
    });
  }
}
