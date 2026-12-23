import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { LIBRARY_EXTERNAL, LIBRARY_GROUPS, LIBRARY_NOT_READY, LIBRARY_PAUSED, LIBRARY_TOTAL } from "@/lib/apps-library";

export const metadata: Metadata = {
  title: "مكتبة التطبيقات — كل تطبيق في كارت",
  description:
    "مكتبة تطبيقات المعلمات: كل تطبيق كارت فيه اسمه وسطر بيقول بيعمل إيه وزرار افتحي. بدون تسجيل، وبيانات المعلمة على جهازها.",
};

const BTN = "bg-indigo-600 hover:bg-indigo-700";

/** الكارت اللي مش جاهز: إما بيجمع بيانات تلاميذ (قيد المراجعة) أو فيه سبب تاني (مش جاهزة). */
function holdOf(app: { paused?: string; notReady?: string }): { badge: string; note: string } | null {
  if (app.paused) return { badge: "قيد المراجعة", note: "بيقدر يجمع أسماء أو درجات، فبنراجعه قبل ما يتفتح." };
  if (app.notReady) return { badge: "مش جاهزة", note: app.notReady };
  return null;
}

const AR = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
function ar(n: number): string {
  return String(n).replace(/[0-9]/g, (d) => AR[Number(d)]);
}

const ACCENT: Record<string, { head: string; chip: string; btn: string; tile: string; ring: string }> = {
  indigo: { head: "from-indigo-600 to-violet-600", chip: "bg-indigo-50 text-indigo-700 border-indigo-200", btn: "bg-indigo-600 hover:bg-indigo-700", tile: "bg-indigo-50 text-indigo-700", ring: "border-slate-200 hover:border-indigo-300" },
  emerald: { head: "from-emerald-600 to-teal-600", chip: "bg-emerald-50 text-emerald-700 border-emerald-200", btn: "bg-emerald-600 hover:bg-emerald-700", tile: "bg-emerald-50 text-emerald-700", ring: "border-slate-200 hover:border-emerald-300" },
  rose: { head: "from-rose-500 to-amber-500", chip: "bg-rose-50 text-rose-700 border-rose-200", btn: "bg-rose-600 hover:bg-rose-700", tile: "bg-rose-50 text-rose-700", ring: "border-slate-200 hover:border-rose-300" },
  amber: { head: "from-amber-500 to-orange-500", chip: "bg-amber-50 text-amber-700 border-amber-200", btn: "bg-amber-600 hover:bg-amber-700", tile: "bg-amber-50 text-amber-700", ring: "border-slate-200 hover:border-amber-300" },
  teal: { head: "from-teal-600 to-cyan-600", chip: "bg-teal-50 text-teal-700 border-teal-200", btn: "bg-teal-600 hover:bg-teal-700", tile: "bg-teal-50 text-teal-700", ring: "border-slate-200 hover:border-teal-300" },
};

export default function AppsLibraryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white pb-16">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <Icon name="gamepad" className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-base leading-tight text-slate-900">معلمات مبدعات</span>
            <span className="block text-[11px] leading-tight text-slate-500">مبادرة بالذكاء الاصطناعي · التعليم المجتمعي</span>
          </span>
        </Link>
        <Link href="/" className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700">
          المنصة
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-5">
        <div className="rounded-3xl bg-gradient-to-l from-indigo-600 to-violet-600 px-6 py-7 text-white shadow-xl shadow-indigo-200 sm:px-8">
          <h1 className="font-display text-2xl leading-snug sm:text-3xl">مكتبة التطبيقات</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-indigo-50 sm:text-base">
            كل تطبيق في كارت: اسمه، سطر بيقول بيعمل إيه، وزرار «افتحي». بدون تسجيل وبدون حساب — المنصة بتفتح التطبيق وبس.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-white/15 px-3 py-1.5">{ar(LIBRARY_TOTAL)} تطبيق في {ar(LIBRARY_GROUPS.length)} مجموعات</span>
            <span className="rounded-full bg-white/15 px-3 py-1.5">{ar(LIBRARY_EXTERNAL)} بره المنصة</span>
            {LIBRARY_PAUSED > 0 && <span className="rounded-full bg-white/15 px-3 py-1.5">{ar(LIBRARY_PAUSED)} قيد المراجعة</span>}
            <span className="rounded-full bg-white/15 px-3 py-1.5">{ar(LIBRARY_NOT_READY)} مش جاهزة</span>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-900">
          <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="text-sm leading-relaxed">
            <span className="font-bold">بياناتك على جهازك.</span> التحضير والاختبارات والاستمارات والكنترول وأسماء التلاميذ بتتخزن على جهازك انتي، مش على المنصة.
          </p>
        </div>
      </section>

      {LIBRARY_GROUPS.map((group, gi) => {
        const a = ACCENT[group.accent];
        return (
          <section key={group.key} className="mx-auto mt-8 max-w-6xl px-5" aria-labelledby={`g-${group.key}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-l ${a.head} text-white shadow-sm`}>
                  <Icon name={group.icon} className="h-4 w-4" />
                </span>
                <div>
                  <h2 id={`g-${group.key}`} className="font-display text-lg text-slate-900">
                    {ar(gi + 1)}. {group.title}
                  </h2>
                  <p className="text-xs text-slate-500">{group.desc}</p>
                </div>
              </div>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600">
                {ar(group.apps.length)} تطبيق
              </span>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.apps.map((app) => {
                const hold = holdOf(app);
                return (
                <li key={app.href + app.title} className={`flex flex-col rounded-3xl border bg-white p-5 shadow-sm transition ${a.ring} ${hold ? "opacity-90" : "hover:-translate-y-0.5 hover:shadow-md"}`}>
                  <div className="flex items-start justify-between gap-2">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${a.tile}`}>
                      <Icon name={app.icon} className="h-5 w-5" />
                    </span>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {app.external && <span className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${a.chip}`}>بره المنصة</span>}
                      {app.duplicateOf && <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-600">نسخة من {app.duplicateOf}</span>}
                      {hold && <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700">{hold.badge}</span>}
                    </div>
                  </div>

                  <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">{app.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{app.desc}</p>

                  {hold && (
                    <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] leading-relaxed text-amber-800">
                      {hold.note}
                    </p>
                  )}

                  <div className="mt-4">
                    {hold ? (
                      <span className="block w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-center text-sm font-bold text-slate-400">
                        {hold.badge}
                      </span>
                    ) : app.external ? (
                      <a href={app.href} target="_blank" rel="noreferrer noopener" className={`flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition ${BTN}`}>
                        افتحي
                        <Icon name="external" className="h-4 w-4" />
                      </a>
                    ) : (
                      <Link href={app.href} className={`flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition ${BTN}`}>
                        افتحي
                      </Link>
                    )}
                  </div>
                </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <footer className="mx-auto mt-12 max-w-6xl px-5 text-center text-xs text-slate-500">
        معلمات مبدعات بالذكاء الاصطناعي — التعليم المجتمعي · {ar(LIBRARY_TOTAL)} تطبيق
      </footer>
    </main>
  );
}
