import Link from "next/link";
import { SECTIONS, colorClasses } from "@/lib/sections";
import { getCurrentUser } from "@/lib/auth";
import { WHATSAPP_CHANNEL_URL, WHATSAPP_GROUP_URL } from "@/lib/forms";
import { db } from "@/db";
import { appRegistry } from "@/db/schema";
import { and, asc, eq } from "drizzle-orm";
import { ensureAppsSeeded } from "@/lib/apps";
import { PublicApps } from "@/components/PublicApps";
import { Icon } from "@/components/Icons";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await getCurrentUser().catch(() => null);
  const cta = "/dashboard";
  const apps = await ensureAppsSeeded()
    .then(() =>
      db
        .select({ id: appRegistry.id, name: appRegistry.name, purpose: appRegistry.purpose, status: appRegistry.status, url: appRegistry.url })
        .from(appRegistry)
        .where(and(eq(appRegistry.isPublic, true), eq(appRegistry.archived, false)))
        .orderBy(asc(appRegistry.sortOrder)),
    )
    .catch(() => []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200"><Icon name="sparkles" className="h-6 w-6" /></span>
          <div>
            <p className="font-display text-lg leading-tight text-slate-900">معلمات مبدعات</p>
            <p className="text-xs text-slate-500">مبادرة بالذكاء الاصطناعي · التعليم المجتمعي</p>
          </div>
        </div>
        <nav className="flex items-center gap-2">
          {user ? (
            <Link href="/dashboard" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
              لوحة التحكم
            </Link>
          ) : (
            <>
              <Link href="/login" className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                تسجيل الدخول
              </Link>
              <Link href="/register" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
                انضمي للمبادرة
              </Link>
            </>
          )}
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-10 text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-1.5 text-sm font-bold text-teal-700"><Icon name="sprout" className="h-4 w-4" /> منصة معلمات مصر - تنمية ٢٠٢٦</p>
        <h1 className="font-display mx-auto mt-3 max-w-3xl text-5xl leading-[1.35] text-slate-900 md:text-6xl">
          مبادرة <span className="mark-hl">معلمات مبدعات</span> بالذكاء الاصطناعي
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base font-semibold text-slate-800">
          مكتبة الموارد وخطط التدريس المفتوحة للمعلمات في التعليم المجتمعي والابتدائي.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">
          منصة تشاركية مفتوحة تهدف إلى تمكين معلمات التعليم المجتمعي والفصول متعددة المستويات من توظيف أدوات الذكاء الاصطناعي التوليدي،
          وإنتاج وسائل تعليمية منخفضة ومنعدمة التكلفة، وتطبيق استراتيجيات إدارة الصف المدمج لعلاج ضعف القرائية وتحقيق التعلم النشط. ارفعي ما أعددتِه من ملفات PDF وWord وفيديوهات وصور وروابط، وحمّلي ما شاركته
          زميلاتك. وفي كل قسم مساعد بالذكاء الاصطناعي يجهّز لك الخطط والأفكار.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={cta} className="rounded-2xl bg-indigo-600 px-6 py-3 text-base font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700">
            تصفحي المنصة الآن
          </Link>
          {!user && (
            <Link href="/login" className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-base font-bold text-slate-700 transition hover:bg-slate-50">
              دخول سريع بنقرة واحدة
            </Link>
          )}
        </div>
        <p className="mt-4 text-xs text-slate-500">التصفح متاح للجميع بدون تسجيل — سجّلي الدخول لاستخدام أدوات التوليد أو لإضافة المحتوى والتعليق.</p>
        <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <span className="inline-flex items-center gap-1.5 align-middle"><Icon name="lock" className="h-4 w-4" /><b>خصوصية الأطفال أولًا:</b></span> لا نجمع بيانات شخصية للأطفال، ولا نعرض أو نلمّح إلى الظروف الأسرية أو الاجتماعية أو الاقتصادية لأي طفل.
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/dashboard/assistant" className="rounded-3xl bg-gradient-to-l from-indigo-600 to-violet-600 p-6 text-white shadow-xl transition hover:-translate-y-1">
            <p className="text-indigo-600"><Icon name="sparkles" className="mx-auto h-9 w-9" /></p>
            <h3 className="mt-3 text-lg font-bold">مساعد المعلمة الذكي</h3>
            <p className="mt-1 text-sm text-white/90">تحضير دروس وأوراق عمل وألعاب وخطط علاجية — سجّلي الدخول لتوليد المحتوى.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold">ابدئي الاستخدام<Icon name="next" className="h-3.5 w-3.5" /></span>
          </Link>
          <Link href="/dashboard/guide" className="rounded-3xl border border-rose-200 bg-rose-50 p-6 transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-emerald-600"><Icon name="sprout" className="mx-auto h-9 w-9" /></p>
            <h3 className="mt-3 text-lg font-bold text-slate-900">من الحرف إلى الإبداع</h3>
            <p className="mt-1 text-sm text-slate-600">مكتبة عملية للتأسيس العلاجي، وإدارة الفصل متعدد المستويات، والاستراتيجيات.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-rose-700">اكتشفي الأدلة<Icon name="next" className="h-3.5 w-3.5" /></span>
          </Link>
          <Link href="/dashboard/forms" className="rounded-3xl border border-violet-200 bg-violet-50 p-6 transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-violet-600"><Icon name="mail" className="mx-auto h-9 w-9" /></p>
            <h3 className="mt-3 text-lg font-bold text-slate-900">الاستمارات</h3>
            <p className="mt-1 text-sm text-slate-600">استمارة المعلمة المبدعة، الجمعيات، رأي الطالب وولي الأمر، وملاحظات المنصة.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-violet-700">أرسلي مشاركتك<Icon name="next" className="h-3.5 w-3.5" /></span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <Link
          href="/dashboard/forms/feedback"
          className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-indigo-200 bg-indigo-50 p-6 transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-indigo-600"><Icon name="message" className="h-7 w-7" /></span>
            <div>
              <h3 className="text-lg font-bold text-slate-900">رأيك يهمنا</h3>
              <p className="mt-1 text-sm text-slate-600">اكتبي رأيك أو اقتراحك في المنصة — بدون تسجيل، وبدون اسم أو بريد أو رقم.</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white">اكتبي رأيك<Icon name="next" className="h-3.5 w-3.5" /></span>
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <h2 className="mb-4 text-xl font-bold text-slate-900">أدوات جاهزة للمعلمات</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <a href="https://screenshot-to-interface-865.lovable.app/" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 hover:bg-emerald-100 md:col-span-2">
            <p className="font-bold text-emerald-700">افتحي منصة تواصل: الدروس والألعاب المحضرة</p>
            <p className="text-sm text-slate-600">موارد جاهزة للصفوف الأول والثاني والثالث، ومكتبة الألعاب التفاعلية.</p>
          </a>
          <a href="/tools/class-tracker.html" className="rounded-2xl border border-indigo-100 bg-white p-4 hover:bg-indigo-50 md:col-span-2">
            <p className="font-bold text-indigo-700">متابعة الفصل (بدون أسماء)</p>
            <p className="text-sm text-slate-600">تسجيل أعداد الواجب والاختبار والدعم الإضافي لكل صف، بدون أي أسماء.</p>
          </a>
          <Link href="/wasael" className="rounded-2xl border border-teal-200 bg-teal-50 p-4 hover:bg-teal-100">
            <p className="font-bold text-teal-800">معمل الوسائل الحسية</p>
            <p className="text-sm text-slate-600">٤٥ وسيلة حسابية جاهزة للعرض والطباعة.</p>
          </Link>
          <Link href="/apps" className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4 hover:bg-indigo-100">
            <p className="font-bold text-indigo-800">تطبيقات المعلمات</p>
            <p className="text-sm text-slate-600">تطبيقات إدارة الصف واللغة العربية والألعاب والتخطيط.</p>
          </Link>
          <a href="/posters" className="rounded-2xl border border-amber-200 bg-amber-50 p-4 hover:bg-amber-100 md:col-span-2">
            <p className="font-bold text-amber-700">بوسترات سلسلة الصف (٦ بوسترات جاهزة للطباعة)</p>
            <p className="text-sm text-slate-600">إدارة الحصة وفوضى الحصة: ترتيب الفصل، روتين الانتقال، تجميع الكراسات، وسبورة واحدة لثلاثة مستويات.</p>
          </a>
          <a href="/references" className="rounded-2xl border border-teal-200 bg-teal-50 p-4 hover:bg-teal-100 md:col-span-2">
            <p className="font-bold text-teal-700">مراجع للمعلمات (تحضير وتوزيع المنهج)</p>
            <p className="text-sm text-slate-600">توزيع منهج اللغة العربية للصفوف الأول والثاني والثالث، وتحضير لغة عربية، وتحضير تربية دينية، وتحضير رياضيات لصفوف متعددة المستويات — تفتح على الموبايل وتتطبع على A4.</p>
          </a>
          <a href="/games" className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4 hover:bg-indigo-100">
            <p className="font-bold text-indigo-700">ألعاب فصلنا على Mable (٥ ألعاب)</p>
            <p className="text-sm text-slate-600">مقاطع الكلمات، غابة الحروف، جدول الضرب، مكونات الأعداد، وحروف الجر — تفتح من الموبايل بدون تحميل.</p>
          </a>
          <a href="/tools/experiences.html" className="rounded-2xl border border-indigo-100 bg-white p-4 hover:bg-indigo-50">
            <p className="font-bold text-indigo-700">تجارب المعلمات مع الذكاء الاصطناعي</p>
            <p className="text-sm text-slate-600">اقرئي تجارب زميلاتك وشاركي تجربتك.</p>
          </a>
          <a href="/tools/clock-lesson.html" className="rounded-2xl border border-indigo-100 bg-white p-4 hover:bg-indigo-50">
            <p className="font-bold text-indigo-700">تعلم الساعة: الصف الثالث</p>
            <p className="text-sm text-slate-600">درس جاهز تفاعلي.</p>
          </a>
          <a href="/files/week1-prep.txt" className="rounded-2xl border border-indigo-100 bg-white p-4 hover:bg-indigo-50">
            <p className="font-bold text-indigo-700">تحضير الأسبوع الأول (أول - ثاني - ثالث)</p>
            <p className="text-sm text-slate-600">نموذج تحضير متعدد المستويات كامل.</p>
          </a>
          <a href="/files/multigrade-arabic-prep.docx" className="rounded-2xl border border-indigo-100 bg-white p-4 hover:bg-indigo-50">
            <p className="font-bold text-indigo-700">تحضير لغة عربية متعدد المستويات (Word)</p>
            <p className="text-sm text-slate-600">ملف قابل للتعديل للصفوف الأول والثاني والثالث.</p>
          </a>
          <a href="/files/week3-prep.docx" className="rounded-2xl border border-indigo-100 bg-white p-4 hover:bg-indigo-50">
            <p className="font-bold text-indigo-700">تحضير الأسبوع الثالث (Word)</p>
            <p className="text-sm text-slate-600">خطة الأسبوع الثالث للصفوف الأول والثاني والثالث.</p>
          </a>
          <a href="/tools/prep-generator.html" className="rounded-2xl border border-indigo-100 bg-white p-4 hover:bg-indigo-50">
            <p className="font-bold text-indigo-700">تحضير الدرس بالبرومبت</p>
            <p className="text-sm text-slate-600">اكتبي الدرس والصفوف، واحصلي على خطة جاهزة للتحضير.</p>
          </a>
          <a href="/tools/prep-form.html" className="rounded-2xl border border-indigo-100 bg-white p-4 hover:bg-indigo-50">
            <p className="font-bold text-indigo-700">نموذج تحضير فارغ للطباعة</p>
            <p className="text-sm text-slate-600">صفحتان A4 بالعرض لأي حصة.</p>
          </a>
          <a href="/tools/games-guide.html" className="rounded-2xl border border-indigo-100 bg-white p-4 hover:bg-indigo-50">
            <p className="font-bold text-indigo-700">دليل الألعاب التعليمية</p>
            <p className="text-sm text-slate-600">لعبة الأرقام الملونة: الفردي والزوجي حسب الصف.</p>
          </a>
          <a href="/tools/heroes-tasks.html" className="rounded-2xl border border-indigo-100 bg-white p-4 hover:bg-indigo-50">
            <p className="font-bold text-indigo-700">مهام الأبطال</p>
            <p className="text-sm text-slate-600">متابعة مهام الطالبات بالنجوم، محفوظة على جهازك فقط.</p>
          </a>
        </div>
      </section>

      {(WHATSAPP_GROUP_URL || WHATSAPP_CHANNEL_URL) && (
        <section className="mx-auto max-w-6xl px-6 pb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-6">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900"><Icon name="megaphone" className="h-5 w-5 text-emerald-600" /> مجتمع معلمات التعليم المجتمعي على واتساب</h3>
              <p className="mt-1 text-sm text-slate-600">مئات المعلمات يجمعهن حب التعلم والتعاون وتبادل الخبرات.</p>
            </div>
            <div className="flex gap-2">
              {WHATSAPP_GROUP_URL && <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noreferrer" className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700">انضمي للمجموعة</a>}
              {WHATSAPP_CHANNEL_URL && <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noreferrer" className="rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-sm font-bold text-emerald-700 hover:bg-emerald-100">تابعي قناتنا على واتساب</a>}
            </div>
          </div>
        </section>
      )}

      {apps.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-12">
          <h2 className="flex items-center justify-center gap-2 text-center text-2xl font-bold text-slate-900"><Icon name="puzzle" className="h-6 w-6 text-indigo-600" /> التطبيقات والموارد</h2>
          <p className="mb-5 mt-1 text-center text-sm text-slate-500">الحالة تُحدّث بعد الاختبار الفعلي (فتح + تنقل + حفظ + إعادة فتح + طباعة + مشاركة).</p>
          <PublicApps items={apps} compact />
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="mb-6 flex items-center justify-center gap-2 text-center text-2xl font-bold text-slate-900"><Icon name="folder" className="h-6 w-6 text-teal-600" /> أقسام المنصة</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s) => {
            const c = colorClasses[s.color];
            return (
              <Link
                key={s.slug}
                href={`/dashboard/${s.slug}`}
                className={`group rounded-3xl border ${c.border} bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}
              >
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${c.soft} text-2xl`}><Icon name={s.icon} className="h-6 w-6" /></span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.description}</p>
                <span className={`mt-4 inline-flex items-center gap-1 text-sm font-semibold ${c.text}`}>استعراض القسم<Icon name="next" className="h-3.5 w-3.5" /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500">
        <p>مبادرة معلمات مبدعات بالذكاء الاصطناعي — التعليم المجتمعي © {new Date().getFullYear()}</p>
        <p className="mt-1 text-xs text-slate-400">هذا الملتقى جهد شخصي تطوعي من المعلمات، وليس جهة رسمية أو تابعاً لوزارة التربية والتعليم، ولا يستقبل تبرعات.</p>
      </footer>
    </main>
  );
}
