import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "بوسترات سلسلة الصف — إدارة الحصة وفوضى الحصة",
  description:
    "ستة بوسترات جاهزة للطباعة لمعلمات التعليم المجتمعي: ترتيب الفصل، روتين الانتقال، تجميع الكراسات، سبورة واحدة لثلاثة مستويات، وحلول لفوضى الحصة.",
};

type Poster = {
  file: string;
  title: string;
  alt: string;
  points: string[];
};

type PosterGroup = {
  key: string;
  name: string;
  icon: string;
  blurb: string;
  accent: string;
  countLabel: string;
  items: Poster[];
};

const GROUPS: PosterGroup[] = [
  {
    key: "management",
    name: "إدارة الحصة",
    icon: "🧩",
    blurb: "أربع خطوات تنظّم الحصة قبل ما تبدأ: ترتيب الفصل، الانتقال الهادئ، تجميع الكراسات، وسبورة تخدم ثلاثة مستويات في وقت واحد.",
    accent: "emerald",
    countLabel: "٤ بوسترات",
    items: [
      {
        file: "01-class-layout-3-shapes.jpg",
        title: "ترتيب الفصل في 3 أشكال",
        alt: "بوستر ترتيب الفصل في 3 أشكال: شكل U للنقاش، شكل مجموعات للمشاريع، شكل صفوف سريع للشرح",
        points: ["شكل U للنقاش وتبادل الآراء", "شكل مجموعات للمشاريع الجماعية", "شكل صفوف للشرح السريع بوضوح"],
      },
      {
        file: "02-transition-routine.jpg",
        title: "روتين الانتقال من غير دوشة",
        alt: "بوستر روتين الانتقال من غير دوشة: إشارة ثابتة للانتقال، أغنية قصيرة 10 ثوانٍ، امدحي أول مجموعة جاهزة",
        points: ["إشارة ثابتة للانتقال", "أغنية قصيرة 10 ثوانٍ", "امدحي أول مجموعة جاهزة"],
      },
      {
        file: "03-collect-notebooks-5min.jpg",
        title: "لمّي الكراسات في 5 دقايق",
        alt: "بوستر لمّي الكراسات في 5 دقايق: كل مجموعة تلم كراساتها، مسؤولة من كل صف، عدّي واقفة مش قاعدة",
        points: ["كل مجموعة تلمّ كراساتها", "مسؤولة من كل صف", "عدّي واقفة مش قاعدة"],
      },
      {
        file: "04-one-board-3-levels.jpg",
        title: "سبورة واحدة لـ3 مستويات",
        alt: "بوستر سبورة واحدة لـ3 مستويات: جزء للمستوى الأعلى، وجزء للمتوسط، وجزء للمستوى الأقل",
        points: ["جزء للمستوى الأعلى: نصوص وتعبير كتابي", "جزء للمتوسط: جمل قصيرة وقواعد بسيطة", "جزء للأقل: كلمات وحروف وتدريب على القراءة"],
      },
    ],
  },
  {
    key: "chaos",
    name: "فوضى الحصة",
    icon: "🫧",
    blurb: "موقفين بتقابلهم كل معلمة: خناقة على القلم، وفصل مفيهوش أدوات. البوسترين يقدّموا حل عملي يبدأ من إيدك.",
    accent: "rose",
    countLabel: "بوسترين",
    items: [
      {
        file: "05-pencil-fight.jpg",
        title: "لما البنات يتخانقوا على القلم",
        alt: "بوستر لما البنات يتخانقوا على القلم: متحكميش مين غلطان، اعملي قاعدة الدور، خلي فيه أقلام مشتركة للفصل",
        points: ["متحكميش مين غلطان", "اعملي قاعدة الدور", "خلي فيه أقلام مشتركة للفصل"],
      },
      {
        file: "06-class-without-tools.jpg",
        title: "الفصل اللي مفيهوش أدوات",
        alt: "بوستر الفصل اللي مفيهوش أدوات: استخدمي خامات البيئة من ورق وكرتون وأغطية، وخلي البنت تصنع أداتها بنفسها",
        points: ["استخدمي خامات البيئة: ورق وكرتون وأغطية", "خلي البنت تصنع أداتها بنفسها"],
      },
    ],
  },
];

const ACCENT: Record<string, { head: string; chip: string; ring: string; button: string }> = {
  emerald: {
    head: "from-emerald-600 to-teal-600",
    chip: "bg-emerald-50 text-emerald-700 border-emerald-200",
    ring: "border-emerald-100 hover:border-emerald-300",
    button: "bg-emerald-600 hover:bg-emerald-700",
  },
  rose: {
    head: "from-rose-500 to-amber-500",
    chip: "bg-rose-50 text-rose-700 border-rose-200",
    ring: "border-rose-100 hover:border-rose-300",
    button: "bg-rose-600 hover:bg-rose-700",
  },
};

export default function PostersPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-teal-50 via-white to-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-teal-600 text-lg text-white shadow-lg shadow-teal-200">✨</span>
          <span>
            <span className="font-display block text-base leading-tight text-slate-900">معلمات مبدعات</span>
            <span className="block text-xs text-slate-500">مبادرة بالذكاء الاصطناعي · التعليم المجتمعي</span>
          </span>
        </Link>
        <Link href="/dashboard" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          المنصة
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-6">
        <div className="animate-fade-up rounded-3xl bg-gradient-to-l from-teal-600 via-emerald-600 to-amber-500 p-6 text-white shadow-xl">
          <p className="text-xs text-white/80">🖼️ سلسلة الصف · بوسترات جاهزة للطباعة</p>
          <h1 className="mt-1 text-2xl font-extrabold leading-snug sm:text-3xl">بوسترات سلسلة الصف</h1>
          <p className="mt-2 text-sm leading-relaxed text-white/90">
            ستة بوسترات من إعداد معلمات تنمية ٢٠٢٦، مجموعة في مكان واحد: أربعة لإدارة الحصة واثنان لفوضى الحصة.
            افتحي البوستر بالحجم الكامل من المتصفح واطبعيه، أو نزّليه على الموبايل وشاركيه مع زميلاتك.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-white/15 px-3 py-1">6 بوسترات</span>
            <span className="rounded-full bg-white/15 px-3 py-1">مجموعتان</span>
            <span className="rounded-full bg-white/15 px-3 py-1">طباعة A4</span>
            <span className="rounded-full bg-white/15 px-3 py-1">بدون أسماء أو بيانات</span>
          </div>
        </div>
      </section>

      {GROUPS.map((group) => {
        const accent = ACCENT[group.accent];
        return (
          <section key={group.key} className="mx-auto max-w-6xl px-5 pb-10">
            <div className={`mb-4 rounded-2xl border bg-white p-4 shadow-sm ${accent.chip}`}>
              <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
                <span>{group.icon}</span>
                <span>{group.name}</span>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-slate-500">{group.countLabel}</span>
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{group.blurb}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((poster) => (
                <article key={poster.file} className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:shadow-lg ${accent.ring}`}>
                  <a href={`/posters/${poster.file}`} target="_blank" rel="noopener noreferrer" className="block bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/posters/${poster.file}`}
                      alt={poster.alt}
                      loading="lazy"
                      className="mx-auto block h-auto w-full"
                    />
                  </a>
                  <div className="p-4">
                    <h3 className="text-base font-extrabold leading-snug text-slate-900">{poster.title}</h3>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                      {poster.points.map((point) => (
                        <li key={point} className="flex gap-1.5">
                          <span className="text-teal-600">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex gap-2">
                      <a
                        href={`/posters/${poster.file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 rounded-xl px-3 py-2 text-center text-sm font-bold text-white ${accent.button}`}
                      >
                        عرض بالحجم الكامل
                      </a>
                      <a
                        href={`/posters/${poster.file}`}
                        download
                        className="rounded-xl border border-slate-200 px-3 py-2 text-center text-sm font-bold text-slate-700 hover:bg-slate-50"
                      >
                        تحميل
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="text-lg font-bold text-slate-900">🖨️ إزاي تطبعي البوستر</h2>
          <ol className="mt-2 space-y-1 text-sm leading-relaxed text-slate-700">
            <li>1. افتحي البوستر «عرض بالحجم الكامل» أو نزّليه بـ«تحميل».</li>
            <li>2. من المتصفح: طباعة ← مقاس A4 ← «ملاءمة الصفحة» أو Fit to page.</li>
            <li>3. للطباعة الملوّنة اختاري خيار الألوان، ولو الورق أبيض وأسود البوستر يفضل مقروء.</li>
          </ol>
          <p className="mt-3 text-xs text-slate-500">
            البوسترات من تصميم معلمات تنمية ٢٠٢٦ — تُستخدم مجانًا في الفصل ومع الزميلات، بدون تغيير في التصميم أو الشعار.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/dashboard" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700">
            العودة للمنصة
          </Link>
          <Link href="/dashboard/guide" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">
            من الحرف إلى الإبداع
          </Link>
        </div>
      </section>
    </main>
  );
}
