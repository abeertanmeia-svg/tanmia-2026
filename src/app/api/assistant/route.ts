import { aiConfigured, callModel } from "@/lib/ai";
import { buildUserPrompt, getTask, offlineTemplate, SYSTEM_PROMPT, type AssistantInput } from "@/lib/assistant";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const rate = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (rate.get(ip) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  rate.set(ip, arr);
  return arr.length > 10;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return Response.json({ error: "طلبات كثيرة خلال دقيقة واحدة، انتظري قليلاً ثم حاولي مجدداً." }, { status: 429 });

  const body = (await req.json().catch(() => null)) as Partial<AssistantInput> | null;
  const task = getTask(String(body?.task ?? ""));
  if (!task) return Response.json({ error: "نوع المساعدة غير صحيح" }, { status: 400 });
  const input: AssistantInput = {
    task: task.id,
    grade: String(body?.grade ?? "").trim().slice(0, 100),
    subject: String(body?.subject ?? "").trim().slice(0, 100),
    details: String(body?.details ?? "").trim().slice(0, 6000),
  };
  if (input.details.length < 5) return Response.json({ error: "اكتبي تفاصيل طلبك (5 أحرف على الأقل)" }, { status: 400 });

  const user = buildUserPrompt(task, input);

  if (aiConfigured()) {
    try {
      const { text, provider } = await callModel({ system: SYSTEM_PROMPT, user });
      return Response.json({ content: text, provider, section: task.section });
    } catch (err) {
      console.error("[assistant]", err);
      return Response.json({ content: offlineTemplate(task, input), provider: "offline", section: task.section, warning: "تعذر الاتصال بخدمة الذكاء الاصطناعي، فعرضنا قالباً منظّماً بدلاً منها." });
    }
  }
  return Response.json({ content: offlineTemplate(task, input), provider: "offline", section: task.section, warning: "لم يُضبط مفتاح الذكاء الاصطناعي في الخادم، فعرضنا قالباً منظّماً للتعبئة يدويًا." });
}
