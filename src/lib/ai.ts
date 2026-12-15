/**
 * طبقة واحدة للاتصال بمزوّد الذكاء الاصطناعي، يستخدمها مساعد المعلمة
 * ومولّد التحضير متعدد الصفوف. المفتاح يُقرأ من متغيرات البيئة فقط.
 */

export type AiProvider = "gemini" | "openai" | "offline";

export function aiConfigured() {
  return Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY);
}

async function callGeminiModel(key: string, model: string, system: string, user: string, json: boolean): Promise<string> {
  // مهلة لكل محاولة: من غيرها ممكن الطلب يعلّق لحد ما الدالة تتقطع في السيرفر.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Number(process.env.AI_TIMEOUT_MS || 20000));
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
    method: "POST",
    signal: controller.signal,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: {
        temperature: json ? 0.6 : 0.7,
        maxOutputTokens: 8192,
        ...(json ? { responseMimeType: "application/json" } : {}),
      },
    }),
  });
  clearTimeout(timer);
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";
  if (!text) throw new Error("Empty Gemini response");
  return text;
}

/**
 * نماذج جوجل بتتقفل أو تترفض مؤقتًا (404 للتقاعد، 503 لضغط الطلبات).
 * فبنجرّب سلسلة نماذج بالترتيب: المحدد في البيئة (أو الافتراضي) ثم البدائل.
 */
const GEMINI_FALLBACKS = ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3.1-flash-lite"];

async function callGemini(key: string, system: string, user: string, json: boolean): Promise<string> {
  const preferred = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const chain = [preferred, ...GEMINI_FALLBACKS.filter((m) => m !== preferred)];
  let lastError: unknown = null;
  for (const model of chain) {
    try {
      return await callGeminiModel(key, model, system, user, json);
    } catch (err) {
      lastError = err;
      const message = err instanceof Error ? err.message : "";
      // 401/403 تعني مشكلة في المفتاح نفسه، فمفيش فايدة من تجربة نموذج تاني.
      if (message.startsWith("Gemini 401") || message.startsWith("Gemini 403")) break;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Gemini failed");
}

async function callOpenAI(key: string, system: string, user: string, json: boolean): Promise<string> {
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      temperature: json ? 0.6 : 0.7,
      max_tokens: 8192,
      ...(json ? { response_format: { type: "json_object" } } : {}),
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content ?? "";
  if (!text) throw new Error("Empty OpenAI response");
  return text;
}

/** نداء واحد: يجرّب Gemini ثم OpenAI، ويعيد النص مع اسم المزوّد. */
export async function callModel(opts: { system: string; user: string; json?: boolean }): Promise<{ text: string; provider: Exclude<AiProvider, "offline"> }> {
  const gemini = process.env.GEMINI_API_KEY;
  const openai = process.env.OPENAI_API_KEY;
  if (gemini) return { text: await callGemini(gemini, opts.system, opts.user, Boolean(opts.json)), provider: "gemini" };
  if (openai) return { text: await callOpenAI(openai, opts.system, opts.user, Boolean(opts.json)), provider: "openai" };
  throw new Error("No AI key configured");
}

/** إزالة أقواس الكود إن أضافها النموذج حول JSON. */
export function parseJsonLoose(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const body = (fenced ? fenced[1] : trimmed).trim();
  try {
    return JSON.parse(body);
  } catch {
    const start = body.indexOf("{");
    const end = body.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(body.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}
