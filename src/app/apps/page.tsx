import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { APPS_COUNT, FEATURED_APP, visibleGroups } from "@/lib/apps-catalog";

export const metadata: Metadata = {
  title: "تطبيقات المعلمات — أدوات الصف والمناهج",
  description:
    "تطبيقات من إعداد معلمات تنمية ٢٠٢٦ في مكان واحد: إدارة الصف، اللغة العربية، الألعاب والتفاعل، التوزيع والخطط، والتوثيق والتواصل.",
};

const ACCENT: Record<string, { head: string; chip: string; ring: string; button: string; text: string }> = {
  indigo: { head: "from-indigo-600 to-violet-600", chip: "bg-indigo-50 text-indigo-700 border-indigo-200", ring: "border-indigo-100 hover:border-indigo-300", button: "bg-indigo-600 hover:bg-indigo-700", text: "text-indigo-700" },
  emerald: { head: "from-emerald-600 to-teal-600", chip: "bg-emerald-50 text-emerald-700 border-emerald-200", ring: "border-emerald-100 hover:border-emerald-300", button: "bg-emerald-600 hover:bg-emerald-700", text: "text-emerald-700" },
  rose: { head: "from-rose-500 to-amber-500", chip: "bg-rose-50 text-rose-700 border-rose-200", ring: "border-rose-100 hover:border-rose-300", button: "bg-rose-600 hover:bg-rose-700", text: "text-rose-700" },
  amber: { head: "from-amber-500 to-orange-500", chip: "bg-amber-50 text-amber-700 border-amber-200", ring: "border-amber-100 hover:border-amber-300", button: "bg-amber-600 hover:bg-amber-700", text: "text-amber-700" },
  teal: { head: "from-teal-600 to-cyan-600", chip: "bg-teal-50 text-teal-700 border-teal-200", ring: "border-teal-100 hover:border-teal-300", button: "bg-teal-600 hover:bg-teal-700", text: "text-teal-700" },
};

const AR = ["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];
function toAr(n: number): string {
  return String(n).replace(/[0-9]/g, (d) => AR[Number(d)]);
}

export default function AppsPage() {
  const groups = visibleGroups();
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <Icon name="gamepad" className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="font-display block text-base leading-tight text-slate-900">معلمات مبدعات</span>
            <span className="block text-[11px] leading-tight text-slate-500">مبادرة بالذكاء الاصطناعي · التعليم المجتمعي</span>
          </span>
        </Link>
        <Link href="/" className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700">
          المنصة
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-l from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-xl shadow-indigo-200">
          <p className="flex items-center gap-2 text-xs font-bold text-white/80">
            <Icon name="clipboard" className="h-4 w-4" /> تطبيقات جاهزة · تفتح من الموبايل
          </p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight">تطبيقات المعلمات</h1>
          <p className="mt-3 text-sm leading-relaxed text-white/90">
تطبيقات من إعداد معلمات تنمية ٢٠٢٦، كلها في مكان واحد: أدوات إدارة الصف، دروس اللغة العربية،
            ألعاب التفاعل، التوزيع والخطط، والتوثيق والتواصل. كل تطبيق يفتح في تاب جديد بدون تحميل وبدون تسجيل.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-white/15 px-3 py-1">{toAr(APPS_COUNT)} تطبيقًا</span>
            <span className="rounded-full bg-white/15 px-3 py-1">٥ مجموعات</span>
            <span className="rounded-full bg-white/15 px-3 py-1">تفتح من الموبايل</span>
            <span className="rounded-full bg-white/15 px-3 py-1">بدون بيانات تلاميذ</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-6">
        <div className="rounded-3xl border border-indigo-200 bg-white p-5 shadow-sm">
          <p className="flex items-center gap-2 text-xs font-bold text-indigo-700">
            <Icon name="backpack" className="h-4 w-4" /> تطبيق كامل
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900">{FEATURED_APP.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{FEATURED_APP.desc}</p>
          <a
            href={`/apps/${FEATURED_APP.slug}.html`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            افتحي الحقيبة الكاملة
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-6">
        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
          نسخ منصة الصف اتشالت من العرض لحد ما نعمل نسخة واحدة نضيفة من غير بيانات تلاميذ.
        </p>
      </section>

      {groups.map((group) => {
        const a = ACCENT[group.accent];
        return (
          <section key={group.key} className="mx-auto max-w-6xl px-5 pb-8">
            <div className={`rounded-3xl border bg-white p-5 shadow-sm ${a.ring}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${a.head} text-white`}>
                      <Icon name={group.icon} className="h-5 w-5" />
                    </span>
                    {group.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{group.desc}</p>
                </div>
                <span className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-bold ${a.chip}`}>
                  {toAr(group.apps.length)} تطبيقات
                </span>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {group.apps.map((app) => (
                  <article key={app.slug} className="flex flex-col rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
                    <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                      <Icon name={app.icon} className={`h-5 w-5 shrink-0 ${a.text}`} />
                      {app.title}
                    </h3>
                    <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-700">{app.desc}</p>
                    <a
                      href={`/apps/${app.slug}.html`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-3 inline-block rounded-xl px-4 py-2 text-center text-sm font-bold text-white ${a.button}`}
                    >
                      افتحي التطبيق
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
          <b>ملاحظة:</b> كل تطبيق ملف مستقل بيفتح لوحده. النسخ القديمة من التطبيقات محفوظة عندنا وليست منشورة.
          مفيش أسماء تلاميذ ولا أرقام ولا صور أطفال في أي تطبيق.
        </div>
      </section>
    </main>
  );
}
