import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "ألعاب فصلنا على Mable — ألعاب تعليمية جاهزة",
  description:
    "خمس ألعاب تعليمية من إعداد معلمات تنمية ٢٠٢٦ على Mable: مقاطع الكلمات، غابة الحروف، جدول الضرب، مكونات الأعداد، وحروف الجر.",
};

type Game = {
  title: string;
  note?: string;
  url: string;
  icon: string;
  purpose: string;
  tags: string[];
  extra?: string;
};

const GAMES: Game[] = [
  {
    title: "قطار المقاطع",
    url: "https://mable.gg/g/apk8b6",
    icon: "🚂",
    purpose: "قراءة: تقسيم الكلمة العربية إلى مقاطع صوتية وجمع النجوم.",
    tags: ["قراءة", "ثلاثة مستويات صفية", "٦ كلمات في كل جولة"],
  },
  {
    title: "غابة الحروف",
    note: "مسجّلة على Mable باسم «ملتقى معلمات مبدعات بالذكاء»",
    url: "https://mable.gg/g/3gmcx0",
    icon: "🌳",
    purpose: "حروف أو مقاطع: المشي في الغابة وجمع أجزاء الكلمة بالترتيب.",
    tags: ["قراءة", "حروف ومقاطع", "ثلاثة مستويات صفية"],
  },
  {
    title: "قطار الرياضيات",
    url: "https://mable.gg/g/ma1ymj",
    icon: "🚄",
    purpose: "جدول الضرب: ١٠ محطات، وفي كل سؤال ٣ اختيارات.",
    tags: ["رياضيات", "جدول الضرب"],
  },
  {
    title: "مزرعة مكونات الأعداد",
    url: "https://mable.gg/g/e773hd",
    icon: "🐰",
    purpose: "مكونات الأعداد: تقسيم عدد من ١ إلى ١٠ بين حظيرتين.",
    tags: ["رياضيات", "أعداد ١–١٠"],
  },
  {
    title: "رحلة حروف الجر — ملتقى معلمات",
    url: "https://mable.gg/g/pd2k95",
    icon: "🪨",
    purpose: "حروف الجر: جمعها في الغابة لتكملة الجمل وجمع النجوم.",
    tags: ["لغة عربية", "حروف الجر"],
    extra: "مكتوب على صفحة اللعبة على Mable إنها تحتاج كمبيوتر (كيبورد وماوس).",
  },
];

const STATUS = { label: "جرّبها التلاميذ في الفصل", badge: "bg-emerald-50 text-emerald-700 border-emerald-200" };

export default function GamesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200"><Icon name="sparkles" className="h-5 w-5" /></span>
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
        <div className="animate-fade-up rounded-3xl bg-gradient-to-l from-indigo-600 via-violet-600 to-fuchsia-500 p-6 text-white shadow-xl">
          <p className="flex items-center gap-2 text-xs text-white/80"><Icon name="gamepad" className="h-4 w-4" /> ألعاب من إعداد معلمات تنمية ٢٠٢٦</p>
          <h1 className="mt-1 text-2xl font-extrabold leading-snug sm:text-3xl">ألعاب فصلنا على Mable</h1>
          <p className="mt-2 text-sm leading-relaxed text-white/90">
            خمس ألعاب تعليمية تفتح في المتصفح من غير تحميل ومن غير تسجيل — من الموبايل أو الكمبيوتر.
            اضغطي «العب» وهتفتح اللعبة على صفحتها، وكل لعبة ليها شاشة بداية تختاري منها الصف أو النمط.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-white/15 px-3 py-1">٥ ألعاب</span>
            <span className="rounded-full bg-white/15 px-3 py-1">بدون تحميل</span>
            <span className="rounded-full bg-white/15 px-3 py-1">تفتح من الموبايل</span>
            <span className="rounded-full bg-white/15 px-3 py-1">مجانية</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-6">
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
          <p className="text-xs font-bold text-amber-700">تطبيق داخل قسم الألعاب</p>
          <h2 className="mt-1 flex items-center gap-2 text-xl font-extrabold text-slate-900"><Icon name="sprout" className="h-5 w-5 text-emerald-600" /> حديقة الأعداد السحرية من ٤ إلى ١٠</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">
            لعبة أعداد للصف الأول — أصدقاء العدد ٤ إلى ١٠، بصور ورسومات جاهزة، تفتح من الموبايل بدون تحميل وبدون تسجيل.
          </p>
          <a href="/games/garden-numbers.html" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-amber-700">
            العبي حديقة الأعداد ←
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-6">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-relaxed text-emerald-900">
          <b>حالة الاختبار:</b> الفحص التقني عندنا كان فتح كل لعبة والوصول لشاشة البداية في كل واحدة
          (وصفحة «قطار المقاطع» اتفتحت على مقاس موبايل ٣٩٠ بكسل). والتجربة الفعلية في الفصل هي تجربة المعلمة
          مع التلاميذ. مفيش هنا أي أرقام أو نتائج — دي شهادة المعلمة من الحصة.
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-10">
        <div className="grid gap-4 md:grid-cols-2">
          {GAMES.map((game) => (
            <article key={game.url} className="flex flex-col rounded-3xl border border-indigo-100 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-lg">
              <div className="flex items-start gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 text-2xl">
                  <Icon name={game.icon} className="h-6 w-6 text-indigo-600" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold leading-snug text-slate-900">{game.title}</h2>
                  {game.note && <p className="mt-0.5 text-[11px] text-slate-500">{game.note}</p>}
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-700">{game.purpose}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {game.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>

              {game.extra && <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-[11px] leading-relaxed text-rose-800">{game.extra}</p>}

              <div className="mt-4 flex items-center gap-2">
                <a
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl bg-indigo-600 px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-indigo-700"
                >
                  العب على Mable ↗
                </a>
                <span className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${STATUS.badge}`}>{STATUS.label}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900"><Icon name="star" className="h-5 w-5 text-indigo-600" /> ملاحظات للمعلمة</h2>
            <p className="mt-2 rounded-xl bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-800">للمعلمة — تتفتح من جهاز المعلمة، مش حساب للتلميذ.</p>
          <ul className="mt-2 space-y-1 text-sm leading-relaxed text-slate-700">
            <li>• الألعاب على منصة Mable، يعني بتفتح على رابط خارجي في تاب جديد — مفيش تحميل ولا حساب.</li>
            <li>• الأفضل تجربي اللعبة على جهازك قبل الحصة، وتتأكدي إن الصوت شغّال لو هتستخدميها مع البنات.</li>
            <li>• «قطار المقاطع» مسجّلة كمان في <Link href="/dashboard/apps" className="font-bold text-indigo-700 underline">التطبيقات والموارد</Link> بنفس الاسم.</li>
            <li>• عندك بوسترات جاهزة للطباعة كمان: <Link href="/posters" className="font-bold text-indigo-700 underline">بوسترات سلسلة الصف</Link>.</li>
          </ul>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/posters" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">
            بوسترات سلسلة الصف
          </Link>
          <Link href="/dashboard/apps" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">
            التطبيقات والموارد
          </Link>
          <Link href="/dashboard" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700">
            العودة للمنصة
          </Link>
        </div>
      </section>
    </main>
  );
}
