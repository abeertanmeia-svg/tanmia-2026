/**
 * فحص سريع لروابط التطبيقات قبل عرض زرار «فتح».
 * الهدف: ما نعرضش زرار ميت — لو الرابط راجع صفحة خطأ أو صفحة حجب/كوكيز أو فاضي، يبقى «اللينك محتاج تحديث».
 */

type Probe = { ok: boolean; at: number };

const CACHE = new Map<string, Probe>();
const TTL = 10 * 60 * 1000; // ١٠ دقايق
const GATE = /cookie check|just a moment|attention required|access denied|verify you are human|cf-browser-verification|enable javascript and cookies/i;

async function probeOne(url: string): Promise<boolean> {
  if (url.startsWith("/")) return true; // ملف داخل المنصة نفسها
  const cached = CACHE.get(url);
  if (cached && Date.now() - cached.at < TTL) return cached.ok;
  let ok = false;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; tanmia-link-probe)", Accept: "text/html,*/*" },
    });
    const body = (await res.text()).slice(0, 4000);
    const title = /<title[^>]*>([^<]*)<\/title>/i.exec(body)?.[1]?.trim() ?? "";
    const isGate = GATE.test(title) || GATE.test(body.slice(0, 1200));
    const isRefresh = /http-equiv=["']?refresh/i.test(body);
    ok = res.ok && body.trim().length > 400 && !isGate && !isRefresh;
  } catch {
    ok = false;
  } finally {
    clearTimeout(timer);
  }
  CACHE.set(url, { ok, at: Date.now() });
  return ok;
}

/** يفحص كل الروابط مرة واحدة بالتوازي، ويرجّع خريطة url → شغال؟ */
export async function probeLinks(urls: string[]): Promise<Record<string, boolean>> {
  const unique = [...new Set(urls.filter(Boolean))];
  const results = await Promise.all(unique.map(async (u) => [u, await probeOne(u)] as const));
  return Object.fromEntries(results);
}
