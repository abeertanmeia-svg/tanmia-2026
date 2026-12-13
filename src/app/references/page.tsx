import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "مراجع للمعلمات — تحضير وتوزيع المنهج",
  description:
    "سبعة مراجع جاهزة لمعلمات التعليم المجتمعي: توزيع منهج اللغة العربية للصفوف الأول والثاني والثالث، وتحضير لغة عربية، وتحضير تربية دينية، وتحضير رياضيات لصفوف متعددة المستويات.",
};

type Doc = {
  file: string;
  title: string;
  grade: string;
  subject: string;
  blurb: string;
  pages: string;
  icon: string;
  points: string[];
};

const DOCS: Doc[] = [
  {
    file: "arabic-curriculum-g1-3-t1.html",
    title: "توزيع منهج اللغة العربية",
    grade: "الصفوف الأول والثاني والثالث",
    subject: "لغة عربية",
    blurb: "التوزيع الرسمي للفصل الدراسي الأول، مع خطة الحصة ٩٠ دقيقة للفصل متعدد المستويات.",
    pages: "الفصل الأول",
    icon: "🗓️",
    points: ["توزيع الصفوف الثلاثة في مستند واحد", "خطة حصة ٩٠ دقيقة", "تنبيهات مهمة للمعلمة"],
  },
  {
    file: "arabic-prep-g1-units.html",
    title: "تحضير لغة عربية — الصف الأول، وحدة بوحدة",
    grade: "المستوى الأول (أول – ثاني – ثالث)",
    subject: "لغة عربية",
    blurb: "خمسة عشر نموذجًا أسبوعيًا من الوحدة التمهيدية لوحدة أسرتي، بأهداف وأنشطة وواجب لكل مستوى.",
    pages: "الفصل الأول",
    icon: "📖",
    points: ["١٥ نموذجًا أسبوعيًا", "واجب لكل مستوى: أولى / ثانية / ثالثة", "توقيع المعلمة واعتماد المدير والموجه"],
  },
  {
    file: "islamic-education.html",
    title: "التربية الدينية — دروس ووحدات",
    grade: "الصفوف الأولية",
    subject: "تربية دينية",
    blurb: "٣٣ درسًا، لكل درس آيته وسورته ومعناه وخمس نقاط شرح على عنوانه.",
    pages: "دروس ووحدات",
    icon: "🕌",
    points: ["٣٣ درسًا كاملة", "آية وسورة ومعنى لكل درس", "خمس نقاط شرح على كل عنوان"],
  },
  {
    file: "arabic-grade3.html",
    title: "دروس اللغة العربية — الصف الثالث",
    grade: "الصف الثالث",
    subject: "لغة عربية",
    blurb: "دروس اللغة العربية للصف الثالث، مجمّعة في مرجع واحد.",
    pages: "الصف الثالث",
    icon: "📗",
    points: ["دروس الصف الثالث", "جاهز للطباعة على A4", "بدون بيانات شخصية"],
  },
  {
    file: "arabic-prep-6-lessons.html",
    title: "تحضير لغة عربية — ٦ دروس",
    grade: "الصفوف الأول والثاني والثالث",
    subject: "لغة عربية",
    blurb: "ستة دروس محضّرة بنموذج التحضير الرسمي: أهداف، وخطوات، وتقويم لكل درس.",
    pages: "تحضير كامل",
    icon: "📝",
    points: ["نموذج التحضير الرسمي", "ستة دروس كاملة", "جاهز للطباعة والتسليم"],
  },
  {
    file: "religion-prep-g1-3.html",
    title: "تحضير التربية الدينية — ١٢ درس",
    grade: "الصفوف الأولية",
    subject: "تربية دينية",
    blurb: "اثنا عشر درسًا محضّرة، مرتبة حسب وحدات المنهج.",
    pages: "اثنا عشر درسًا",
    icon: "🕌",
    points: ["١٢ درسًا محضّرة", "مرتبة حسب الوحدات", "بنفس نموذج التحضير"],
  },
  {
    file: "math-prep-multilevel-t2.html",
    title: "تحضير الرياضيات — صفوف متعددة المستويات",
    grade: "فصل متعدد المستويات",
    subject: "رياضيات",
    blurb: "تحضير الفصل الدراسي الثاني لصفوف مختلفة المستويات في حصة واحدة.",
    pages: "الفصل الثاني",
    icon: "🔢",
    points: ["ثلاثة مستويات في حصة واحدة", "أهداف وخطوات وتقويم", "جاهز للطباعة"],
  },
];

export default function ReferencesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-teal-50 via-white to-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-200"><Icon name="sparkles" className="h-5 w-5" /></span>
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
          <p className="flex items-center gap-2 text-xs text-white/80"><Icon name="book" className="h-4 w-4" /> مراجع جاهزة · تحضير وتوزيع المنهج</p>
          <h1 className="mt-1 text-2xl font-extrabold leading-snug sm:text-3xl">مراجع للمعلمات</h1>
          <p className="mt-2 text-sm leading-relaxed text-white/90">
            سبعة مراجع من إعداد معلمات تنمية ٢٠٢٦: توزيع منهج اللغة العربية للصفوف الأول والثاني والثالث،
            وتحضير لغة عربية للصف الأول وحدة بوحدة، وتحضير لغة عربية لستة دروس، وتحضير تربية دينية، وتحضير رياضيات لصفوف متعددة المستويات.
            كل مرجع يتفتح على الموبايل ويتطبع على A4 زي ما هو.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-white/15 px-3 py-1">٧ مراجع</span>
            <span className="rounded-full bg-white/15 px-3 py-1">تفتح على الموبايل</span>
            <span className="rounded-full bg-white/15 px-3 py-1">طباعة A4</span>
            <span className="rounded-full bg-white/15 px-3 py-1">بدون بيانات شخصية</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-10">
        <div className="grid gap-4 sm:grid-cols-2">
          {DOCS.map((doc) => (
            <article key={doc.file} className="flex flex-col overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-sm transition hover:border-teal-300 hover:shadow-lg">
              <div className="flex items-start gap-3 border-b border-slate-100 p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon name={doc.icon} className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <h2 className="text-base font-extrabold leading-snug text-slate-900">{doc.title}</h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {doc.grade} · {doc.subject}
                  </p>
                </div>
              </div>
              <div className="flex-1 p-4">
                <p className="text-sm leading-relaxed text-slate-600">{doc.blurb}</p>
                <ul className="mt-2 space-y-1 text-sm text-slate-600">
                  {doc.points.map((point) => (
                    <li key={point} className="flex gap-1.5">
                      <span className="text-teal-600">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs font-bold text-teal-700">{doc.pages}</p>
              </div>
              <div className="flex gap-2 p-4 pt-0">
                <a
                  href={`/references/${doc.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl bg-teal-600 px-3 py-2 text-center text-sm font-bold text-white hover:bg-teal-700"
                >
                  افتحي المرجع
                </a>
                <a
                  href={`/references/${doc.file}`}
                  download
                  className="rounded-xl border border-slate-200 px-3 py-2 text-center text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  تحميل
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900"><Icon name="pdf" className="h-5 w-5 text-amber-600" /> إزاي تطبعي المرجع</h2>
          <ol className="mt-2 space-y-1 text-sm leading-relaxed text-slate-700">
            <li>١. افتحي المرجع «افتحي المرجع» — بيتفتح في تاب جديد على الموبايل أو الكمبيوتر.</li>
            <li>٢. من المتصفح: طباعة ← مقاس A4 ← «ملاءمة الصفحة» أو Fit to page، مع تشغيل طباعة الخلفية لو ظهرت خانة Background graphics.</li>
            <li>٣. الجداول عريضة، فلو الطباعة ضغطت الكلام جرّبي «Landscape» (أفقي) للجداول الكبيرة.</li>
          </ol>
          <p className="mt-3 text-xs text-slate-500">
            المراجع من إعداد معلمات تنمية ٢٠٢٦ — تُستخدم مجانًا في الفصل ومع الزميلات.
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
            ألعاب فصلنا
          </Link>
        </div>
      </section>
    </main>
  );
}
