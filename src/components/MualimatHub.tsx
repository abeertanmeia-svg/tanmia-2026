import Link from "next/link";
import { CHALLENGES, STATIONS } from "@/lib/mualimat";
import { MualimatLibrary } from "./MualimatLibrary";

/** رقم الأسبوع داخل السنة — لتدوير تحدي الأسبوع تلقائيًا. */
function weekOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 1);
  const days = Math.floor((date.getTime() - start.getTime()) / 86_400_000);
  return Math.floor(days / 7);
}

export function MualimatHub({ extraCount }: { extraCount: number }) {
  const challenge = CHALLENGES[weekOfYear() % CHALLENGES.length];

  return (
    <div className="animate-fade-up space-y-8">
      {/* الغلاف */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-indigo-700 via-violet-700 to-fuchsia-700 px-6 py-8 text-white shadow-xl md:px-10 md:py-12">
        <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 right-4 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.25em] text-amber-200">التعليم المجتمعي · معلمات مبدعات</p>
          <h1 className="mt-3 font-display text-3xl leading-tight md:text-5xl">معلمات مبدعات بالذكاء الاصطناعي</h1>
          <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-base">
            هنا لا نجمع الأدوات فقط؛ نبني طريقة تعليم تناسبك وتخدم تلاميذك. اختاري خطوة صغيرة، جرّبيها، ثم شاركي أثرها.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <Link
              href="/dashboard/preparation/prep"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-extrabold text-indigo-700 shadow-lg transition hover:bg-amber-50 active:scale-[0.99]"
            >
              ✨ ابدئي من مولّد التحضير
            </Link>
            <Link
              href="#library"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              📚 مكتبة الموارد
            </Link>
            <Link
              href="/dashboard/assistant"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              🤖 مساعد المعلمة الذكي
            </Link>
          </div>
        </div>
      </section>

      {/* المحطات */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900 md:text-2xl">رحلة المعلمة</h2>
          <p className="text-xs text-slate-500">خطوة واحدة واضحة أفضل من عشر أدوات لا تُستخدم</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {STATIONS.map((s) => (
            <div key={s.title} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="font-display text-3xl text-indigo-200">{s.n}</span>
              <p className="mt-1 text-lg font-bold text-slate-900">{s.title}</p>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{s.text}</p>
              <Link href={s.href} className="mt-4 text-sm font-bold text-indigo-700 hover:underline">
                {s.action} ←
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* تحدي الأسبوع */}
      <section className="overflow-hidden rounded-3xl border border-amber-200 bg-amber-50">
        <div className="flex flex-col gap-4 p-5 md:flex-row md:items-start md:justify-between md:p-7">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-700">تحدي الأسبوع</p>
            <h2 className="mt-2 text-xl font-bold text-slate-900 md:text-2xl">{challenge.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{challenge.intro}</p>
            <ol className="mt-4 space-y-2 text-sm text-slate-700">
              {challenge.steps.map((step, i) => (
                <li key={i} className="flex gap-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber-200 text-[11px] font-bold text-amber-900">{i + 1}</span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="shrink-0 md:w-52">
            <Link
              href="/dashboard/preparation/prep"
              className="flex min-h-[48px] items-center justify-center rounded-2xl bg-amber-500 px-4 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-amber-600"
            >
              ابدأي التحدي
            </Link>
            <p className="mt-2 text-center text-[11px] leading-relaxed text-amber-800">
              التحدي يتغيّر تلقائيًا كل أسبوع. لا درجات ولا تقييم — تجربة واحدة تكفي.
            </p>
          </div>
        </div>
      </section>

      {/* المكتبة */}
      <section id="library" className="scroll-mt-24">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 md:text-2xl">مكتبة الموارد</h2>
            <p className="mt-1 text-sm text-slate-500">خمسة موارد جاهزة، كل مورد بهدفه وطريقة استخدامه وما يمكن تعديله.</p>
          </div>
          <Link href="#teacher-additions" className="text-sm font-bold text-indigo-700 hover:underline">
            إضافات المعلمات في القسم ({extraCount}) ←
          </Link>
        </div>
        <MualimatLibrary />
      </section>
    </div>
  );
}
