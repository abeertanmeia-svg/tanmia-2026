import Link from "next/link";
import { SCHOOL_SUBJECTS, colorClasses } from "@/lib/sections";
import { getCurrentUser } from "@/lib/auth";
import { WHATSAPP_CHANNEL_URL, WHATSAPP_GROUP_URL } from "@/lib/forms";
import { db } from "@/db";
import { appRegistry } from "@/db/schema";
import { and, asc, eq } from "drizzle-orm";
import { ensureAppsSeeded } from "@/lib/apps";
import { PublicApps } from "@/components/PublicApps";
import { Icon } from "@/components/Icons";
import { toArabicDigits } from "@/lib/digits";

export const dynamic = "force-dynamic";

// الصفحة الرئيسية: هدف واحد واضح (تحضير درس)، بحث وفلاتر بالصف والمادة،
// سبعة أبواب للأقسام، وأدوات جاهزة. بدون تسجيل، والتطفح مفتوح للجميع.

const PRIMARY = { href: "/dashboard/preparation/prep", label: "ابدئي تحضير درس", hint: "خطة جاهزة للطباعة في دقيقتين" };

// الصفوف والمادة كما هي مخزّنة في قاعدة البيانات، حتى لا يرجع الفلتر فارغًا.
const GRADES = [
  { label: "الصفوف ١–٣", value: "الصفوف 1-3" },
  { label: "الصفوف ٤–٦", value: "الصفوف 4-6" },
];
const SUBJECTS = ["اللغة العربية", "الرياضيات", "التربية الإسلامية"].filter((s) => SCHOOL_SUBJECTS.includes(s));

const DOORS: { href: string; icon: string; title: string; desc: string; color: string }[] = [
  { href: "/dashboard/preparation", icon: "word", title: "التحضير", desc: "خطط الدروس وتوزيع المنهج ونماذج جاهزة للطباعة", color: "indigo" },
  { href: "/dashboard/literacy", icon: "book", title: "القراءة والكتابة", desc: "تأسيس الحروف والكلمات خطوة بخطوة", color: "rose" },
  { href: "/dashboard/multilevel", icon: "target", title: "الصف متعدد المستويات", desc: "إدارة الحصة لثلاثة صفوف في وقت واحد", color: "amber" },
  { href: "/dashboard/games", icon: "gamepad", title: "الألعاب والوسائل", desc: "ألعاب تعليمية ووسائل حسابية منخفضة التكلفة", color: "pink" },
  { href: "/dashboard/exchange", icon: "handshake", title: "تبادل الخبرات", desc: "تجارب زميلاتك وأفكارهن الناجحة", color: "teal" },
  { href: "/references", icon: "pdf", title: "المراجع", desc: "توزيع المنهج وتحضير الدروس المعتمدة", color: "sky" },
  { href: "/dashboard/assistant", icon: "sparkles", title: "المساعد الذكي", desc: "يجهّز لك خطة أو ورقة عمل أو لعبة في دقائق", color: "violet" },
];

const STEPS = [
  { n: "١", t: "اختاري الصف والمادة", d: "من الأزرار فوق" },
  { n: "٢", t: "اختاري ما تحتاجينه", d: "درس أو وسيلة أو لعبة" },
  { n: "٣", t: "اطبعي أو شاركي", d: "A4، أو على واتساب" },
];

const QUICK = [
  { href: "/dashboard/strategies", icon: "brain", title: "استراتيجيات الدرس", desc: "خطة وورقة عمل وأنشطة وألعاب" },
  { href: "/tools/prep-form.html", icon: "clipboard", title: "نموذج تحضير فارغ", desc: "صفحتان A4 للطباعة" },
  { href: "/posters", icon: "image", title: "بوسترات الفصل", desc: "١٠ بوسترات جاهزة" },
  { href: "/tools/clock-lesson.html", icon: "clock", title: "تعلّم الساعة", desc: "درس تفاعلي للصف الثالث" },
  { href: "/tools/class-tracker.html", icon: "sheet", title: "متابعة الفصل", desc: "أعداد فقط، بدون أسماء" },
];

const READY: { href: string; title: string; desc: string; color: string; span?: boolean }[] = [
  { href: "/tools/certificates.html", title: "شهادات تكريم ومراجعات مطبوعة", desc: "شهادات تقدير وكروت مراجعة تُكتب وتُطبع من الموبايل — تعمل بدون إنترنت ولا تحفظ أي بيانات.", color: "indigo", span: true },
  { href: "/apps", title: "تطبيقات المعلمات", desc: "تطبيقات إدارة الصف واللغة العربية والألعاب والتخطيط.", color: "indigo" },
  { href: "/wasael", title: "معمل الوسائل الحسية", desc: "٤٥ وسيلة حسابية جاهزة للعرض والطباعة.", color: "teal" },
  { href: "/games", title: "ألعاب فصلنا على Mable (٥ ألعاب)", desc: "مقاطع الكلمات، غابة الحروف، جدول الضرب، مكونات الأعداد، وحروف الجر — تفتح من الموبايل بدون تحميل.", color: "indigo" },
  { href: "/dashboard/books", title: "كتب الوزارة (٦٨ كتابًا للصفوف ١–٦)", desc: "كتب الطالب الرسمية للترم الأول ٢٠٢٦/٢٠٢٧ بروابط مباشرة من مكتبة الوزارة.", color: "teal" },
  { href: "/references", title: "مراجع للمعلمات (تحضير وتوزيع المنهج)", desc: "توزيع منهج اللغة العربية للصفوف الأول والثاني والثالث، وتحضير لغة عربية، وتحضير تربية دينية، وتحضير رياضيات لصفوف متعددة المستويات — تفتح على الموبايل وتتطبع على A4.", color: "teal" },
  { href: "/files/week1-prep.txt", title: "تحضير الأسبوع الأول (أول - ثاني - ثالث)", desc: "نموذج تحضير متعدد المستويات كامل.", color: "slate" },
  { href: "/files/multigrade-arabic-prep.docx", title: "تحضير لغة عربية متعدد المستويات (Word)", desc: "ملف قابل للتعديل للصفوف الأول والثاني والثالث.", color: "slate" },
  { href: "/files/week3-prep.docx", title: "تحضير الأسبوع الثالث (Word)", desc: "خطة الأسبوع الثالث للصفوف الأول والثاني والثالث.", color: "slate" },
  { href: "/tools/experiences.html", title: "تجارب المعلمات مع الذكاء الاصطناعي", desc: "اقرئي تجارب زميلاتك وشاركي تجربتك.", color: "slate" },
  { href: "/tools/prep-generator.html", title: "تحضير الدرس بالبرومبت", desc: "اكتبي الدرس والصفوف، واحصلي على خطة جاهزة للتحضير.", color: "slate" },
  { href: "/tools/games-guide.html", title: "دليل الألعاب التعليمية", desc: "لعبة الأرقام الملونة: الفردي والزوجي حسب الصف.", color: "slate" },
];

const READY_TONE: Record<string, { box: string; title: string }> = {
  indigo: { box: "border-indigo-200 bg-indigo-50 hover:bg-indigo-100", title: "text-indigo-800" },
  teal: { box: "border-teal-200 bg-teal-50 hover:bg-teal-100", title: "text-teal-800" },
  slate: { box: "border-slate-200 bg-white hover:bg-slate-50", title: "text-slate-800" },
};

export default async function HomePage() {
  const user = await getCurrentUser().catch(() => null);
  const apps = await ensureAppsSeeded()
    .then(() =>
      db
        .select({ id: appRegistry.id, name: appRegistry.name, purpose: appRegistry.purpose, status: appRegistry.status, url: appRegistry.url })
        .from(appRegistry)
        .where(and(eq(appRegistry.isPublic, true), eq(appRegistry.archived, false)))
        .orderBy(asc(appRegistry.sortOrder)),
    )
    .catch(() => []);
  const year = toArabicDigits(new Date().getFullYear());

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white text-slate-900">
      {WHATSAPP_CHANNEL_URL && (
        <a
          href={WHATSAPP_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-emerald-600 px-4 py-2 text-center text-sm font-bold text-white hover:bg-emerald-700"
        >
          تابعي قناتنا على واتساب
        </a>
      )}

      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <Icon name="sparkles" className="h-5 w-5" />
          </span>
          <span>
            <span className="font-display block text-base leading-tight text-slate-900">معلمات مبدعات</span>
            <span className="block text-xs text-slate-500">مبادرة بالذكاء الاصطناعي · التعليم المجتمعي</span>
          </span>
        </div>
        <Link
          href={user ? "/dashboard" : "/login"}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          {user ? "لوحة التحكم" : "ادخلي للمنصة"}
        </Link>
      </header>

      {/* الهدف الأول: تحضير درس */}
      <section className="mx-auto max-w-5xl px-5 pt-2">
        <div className="rounded-3xl bg-gradient-to-l from-indigo-600 via-violet-600 to-indigo-600 p-6 text-white shadow-xl">
          <p className="text-sm text-white/80">مرحباً يا معلمة التعليم المجتمعي</p>
          <h1 className="font-display mt-1 text-2xl leading-snug sm:text-3xl">ماذا تحتاجين اليوم؟</h1>
          <Link
            href={PRIMARY.href}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-base font-extrabold text-indigo-700 shadow-md hover:bg-indigo-50"
          >
            {PRIMARY.label}
          </Link>
          <p className="mt-2 text-xs text-white/80">{PRIMARY.hint}</p>
        </div>
      </section>

      {/* البحث والفلاتر */}
      <section className="mx-auto max-w-5xl px-5 pt-5">
        <form action="/dashboard/search" className="flex gap-2">
          <input
            name="q"
            placeholder="ابحثي: الضرب، الحروف، الساعة..."
            className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
          <button type="submit" className="rounded-2xl bg-indigo-600 px-5 text-base font-bold text-white hover:bg-indigo-700">
            بحث
          </button>
        </form>
        <div className="mt-4 space-y-3">
          <p className="text-sm font-bold text-slate-700">اختاري صفك</p>
          <div className="flex flex-wrap gap-2">
            {GRADES.map((g) => (
              <Link
                key={g.value}
                href={`/dashboard/search?grade=${encodeURIComponent(g.value)}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:border-indigo-300 hover:bg-indigo-50"
              >
                {g.label}
              </Link>
            ))}
          </div>
          {SUBJECTS.length > 0 && (
            <>
              <p className="text-sm font-bold text-slate-700">أو المادة</p>
              <div className="flex flex-wrap gap-2">
                {SUBJECTS.map((s) => (
                  <Link
                    key={s}
                    href={`/dashboard/search?subject=${encodeURIComponent(s)}`}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ابدئي من هنا */}
      <section className="mx-auto max-w-5xl px-5 pt-8">
        <h2 className="text-lg font-extrabold text-slate-900">ابدئي من هنا</h2>
        <ol className="mt-3 grid gap-3 sm:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-indigo-100 font-extrabold text-indigo-700">{s.n}</span>
              <span>
                <span className="block font-bold text-slate-900">{s.t}</span>
                <span className="block text-sm text-slate-500">{s.d}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* أبواب الأقسام */}
      <section className="mx-auto max-w-5xl px-5 pt-8">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900">الأقسام</h2>
          <Link href="/dashboard" className="text-sm font-bold text-indigo-700 hover:underline">
            كل الأقسام
          </Link>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DOORS.map((d) => {
            const c = colorClasses[d.color] ?? colorClasses.indigo;
            return (
              <Link
                key={d.href}
                href={d.href}
                className={`flex flex-col gap-2 rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${c.border} ${c.soft}`}
              >
                <span className={`grid h-10 w-10 place-items-center rounded-xl bg-white ${c.text}`}>
                  <Icon name={d.icon} className="h-5 w-5" />
                </span>
                <span className="text-base font-extrabold text-slate-900">{d.title}</span>
                <span className="text-sm leading-relaxed text-slate-600">{d.desc}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* أدوات سريعة */}
      <section className="mx-auto max-w-5xl px-5 pt-8">
        <h2 className="text-lg font-extrabold text-slate-900">أدوات سريعة</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {QUICK.map((q) => (
            <a
              key={q.href}
              href={q.href}
              className="rounded-2xl border border-slate-200 bg-white p-4 hover:border-indigo-300 hover:bg-indigo-50"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
                <Icon name={q.icon} className="h-5 w-5" />
              </span>
              <span className="mt-2 block text-sm font-bold text-slate-900">{q.title}</span>
              <span className="block text-xs text-slate-500">{q.desc}</span>
            </a>
          ))}
        </div>
      </section>

      {/* أدوات وموارد جاهزة */}
      <section className="mx-auto max-w-5xl px-5 pt-8">
        <h2 className="text-lg font-extrabold text-slate-900">أدوات وموارد جاهزة</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {READY.map((r) => {
            const t = READY_TONE[r.color] ?? READY_TONE.slate;
            return (
              <a key={r.href} href={r.href} className={`rounded-2xl border p-4 ${t.box} ${r.span ? "md:col-span-2" : ""}`}>
                <p className={`font-bold ${t.title}`}>{r.title}</p>
                <p className="text-sm text-slate-600">{r.desc}</p>
              </a>
            );
          })}
        </div>
      </section>

      {apps.length > 0 && (
        <section className="mx-auto max-w-5xl px-5 pt-8">
          <h2 className="flex items-center justify-center gap-2 text-center text-2xl font-bold text-slate-900">
            <Icon name="puzzle" className="h-6 w-6 text-indigo-600" /> التطبيقات والموارد
          </h2>
          <p className="mb-5 mt-1 text-center text-sm text-slate-500">الحالة تُحدّث بعد الاختبار الفعلي (فتح + تنقل + حفظ + إعادة فتح + طباعة + مشاركة).</p>
          <PublicApps items={apps} compact />
        </section>
      )}

      {/* رأيك يهمنا */}
      <section className="mx-auto max-w-5xl px-5 pt-8">
        <Link
          href="/dashboard/forms/feedback"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 hover:bg-amber-100"
        >
          <span className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-amber-600">
              <Icon name="message" className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-extrabold text-slate-900">رأيك يهمنا</span>
              <span className="block text-sm text-slate-600">اقتراح أو فكرة أو خطأ، بدون اسم ولا بريد ولا رقم.</span>
            </span>
          </span>
          <span className="rounded-xl bg-amber-600 px-4 py-2 text-sm font-bold text-white">أرسلي رأيك</span>
        </Link>
      </section>

      {(WHATSAPP_GROUP_URL || WHATSAPP_CHANNEL_URL) && (
        <section className="mx-auto max-w-5xl px-5 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-6">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Icon name="megaphone" className="h-5 w-5 text-emerald-600" /> مجتمع معلمات التعليم المجتمعي على واتساب
              </h3>
              <p className="mt-1 text-sm text-slate-600">مئات المعلمات يجمعهن حب التعلم والتعاون وتبادل الخبرات.</p>
            </div>
            <div className="flex gap-2">
              {WHATSAPP_GROUP_URL && (
                <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noreferrer" className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700">
                  انضمي للمجموعة
                </a>
              )}
              {WHATSAPP_CHANNEL_URL && (
                <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noreferrer" className="rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-sm font-bold text-emerald-700 hover:bg-emerald-100">
                  تابعي قناتنا على واتساب
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      <footer className="mx-auto mt-10 max-w-5xl border-t border-slate-200 px-5 py-6 text-sm text-slate-500">
        <p className="flex items-center gap-2 font-semibold text-slate-700">
          <Icon name="lock" className="h-4 w-4" /> المنصة مجانية ومفتوحة. لا نجمع بيانات الأطفال، ولا نعرض ظروفهم.
        </p>
        <p className="mt-2">مبادرة معلمات مبدعات بالذكاء الاصطناعي — التعليم المجتمعي © {year}</p>
        <p className="mt-1 text-xs text-slate-400">هذا الملتقى جهد شخصي تطوعي من المعلمات، وليس جهة رسمية أو تابعاً لوزارة التربية والتعليم، ولا يستقبل تبرعات.</p>
      </footer>
    </main>
  );
}
