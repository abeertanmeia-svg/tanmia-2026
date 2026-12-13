import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { WasaelGrid } from "@/components/WasaelGrid";
import { WASAEL, WASAEL_GROUPS } from "@/lib/wasael";

export const metadata: Metadata = {
  title: "معمل الوسائل — وسائل حسابية جاهزة للطباعة",
  description:
    "خمس وأربعون وسيلة حسابية من إعداد معلمات تنمية ٢٠٢٦: جداول الضرب بأطقم القصص والنسخ المحلولة، قوالب جمع وطرح رأسي، بطاقات أقلب واقسم، المقارنة والأرقام، ولعبة التقريب.",
};

const ACCENT: Record<string, { head: string; chip: string; ring: string; button: string; text: string }> = {
  indigo: {
    head: "from-indigo-600 to-violet-600",
    chip: "bg-indigo-50 text-indigo-700 border-indigo-200",
    ring: "border-indigo-100 hover:border-indigo-300",
    button: "bg-indigo-600 hover:bg-indigo-700",
    text: "text-indigo-700",
  },
  emerald: {
    head: "from-emerald-600 to-teal-600",
    chip: "bg-emerald-50 text-emerald-700 border-emerald-200",
    ring: "border-emerald-100 hover:border-emerald-300",
    button: "bg-emerald-600 hover:bg-emerald-700",
    text: "text-emerald-700",
  },
  rose: {
    head: "from-rose-500 to-amber-500",
    chip: "bg-rose-50 text-rose-700 border-rose-200",
    ring: "border-rose-100 hover:border-rose-300",
    button: "bg-rose-600 hover:bg-rose-700",
    text: "text-rose-700",
  },
  amber: {
    head: "from-amber-500 to-orange-500",
    chip: "bg-amber-50 text-amber-700 border-amber-200",
    ring: "border-amber-100 hover:border-amber-300",
    button: "bg-amber-600 hover:bg-amber-700",
    text: "text-amber-700",
  },
  teal: {
    head: "from-teal-600 to-cyan-600",
    chip: "bg-teal-50 text-teal-700 border-teal-200",
    ring: "border-teal-100 hover:border-teal-300",
    button: "bg-teal-600 hover:bg-teal-700",
    text: "text-teal-700",
  },
};

export default function WasaelPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-teal-50 via-white to-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-200">
            <Icon name="toolbox" className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="font-display block text-base leading-tight text-slate-900">معلمات مبدعات</span>
            <span className="block text-xs text-slate-500">مبادرة بالذكاء الاصطناعي · التعليم المجتمعي</span>
          </span>
        </Link>
        <Link href="/dashboard" className="shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          المنصة
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-6">
        <div className="animate-fade-up rounded-3xl bg-gradient-to-l from-teal-600 via-emerald-600 to-amber-500 p-6 text-white shadow-xl">
          <p className="flex items-center gap-2 text-xs text-white/85">
            <Icon name="toolbox" className="h-4 w-4" />
            معمل الوسائل · وسائل حسابية جاهزة للطباعة
          </p>
          <h1 className="mt-1 text-2xl font-extrabold leading-snug sm:text-3xl">معمل الوسائل الحسية</h1>
          <p className="mt-2 text-sm leading-relaxed text-white/90">
            خمس وأربعون وسيلة من إعداد معلمات تنمية ٢٠٢٦، كلها في مكان واحد: جداول الضرب بأطقم قصص ونسخ محلولة،
            قوالب جمع وطرح رأسي، بطاقات «أقلب واقسم»، المقارنة والأرقام، ولعبة التقريب.
            اضغطي «عرض وتكبير» لتشوف الوسيلة بحجمها، وبعدين اطبعيها وقصّيها.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-white/15 px-3 py-1">٤٥ وسيلة</span>
            <span className="rounded-full bg-white/15 px-3 py-1">٥ مجموعات</span>
            <span className="rounded-full bg-white/15 px-3 py-1">طباعة A4</span>
            <span className="rounded-full bg-white/15 px-3 py-1">بدون أسماء أو بيانات</span>
          </div>
        </div>
      </section>

      {WASAEL_GROUPS.map((group) => {
        const accent = ACCENT[group.accent] ?? ACCENT.teal;
        const items = WASAEL.filter((item) => item.group === group.key);
        if (items.length === 0) return null;
        return (
          <section key={group.key} className="mx-auto max-w-6xl px-5 pb-10">
            <div className={`mb-4 rounded-2xl border bg-white p-4 shadow-sm ${accent.chip}`}>
              <h2 className="flex flex-wrap items-center gap-2 text-xl font-extrabold text-slate-900">
                <Icon name={group.icon} className={`h-5 w-5 ${accent.text}`} />
                <span>{group.name}</span>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-slate-500">{group.countLabel}</span>
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{group.blurb}</p>
            </div>
            <WasaelGrid items={items} accent={accent} />
          </section>
        );
      })}

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Icon name="pdf" className="h-5 w-5 text-amber-600" />
            إزاي تطبعي الوسيلة
          </h2>
          <ol className="mt-2 space-y-1 text-sm leading-relaxed text-slate-700">
            <li>١. اضغطي «عرض وتكبير» أو «تحميل» عشان تفتحي الصورة بحجمها الأصلي.</li>
            <li>٢. من المتصفح: طباعة ← مقاس A4 ← «ملاءمة الصفحة» أو Fit to page.</li>
            <li>٣. وسائل القص (أطقم القصص وعلامات المقارنة وبطاقات الأرقام) تطبع على ورق مقوى لو متاح، وتتقص على الخطوط.</li>
            <li>٤. النسخ المحلولة للتصحيح الذاتي: خليها مع التلميذة تتأكد من إجابتها بنفسها.</li>
          </ol>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            الوسائل من إعداد معلمات تنمية ٢٠٢٦، تُستخدم مجانًا في الفصل ومع الزميلات، وبدون تغيير في التصميم.
            لا تحتوي على أسماء تلميذات ولا بيانات شخصية.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/dashboard" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700">
            العودة للمنصة
          </Link>
          <Link href="/posters" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">
            بوسترات سلسلة الصف
          </Link>
          <Link href="/games" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">
            الألعاب التعليمية
          </Link>
        </div>
      </section>
    </main>
  );
}
