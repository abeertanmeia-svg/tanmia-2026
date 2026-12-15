import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { toArabicDigits } from "@/lib/digits";
import { booksByGrade, MOE_BOOKS, MOE_SOURCE_URL, MOE_TERM_LABEL, subjectLabel } from "@/lib/moe-books";

export const metadata: Metadata = {
  title: "كتب الوزارة — كتب الطالب للصفوف ١–٦",
};

export default function BooksPage() {
  const grades = booksByGrade();

  return (
    <div className="animate-fade-up space-y-6">
      <div>
        <h1 className="font-display text-2xl text-slate-900">كتب الوزارة</h1>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          كتب الطالب الرسمية من مكتبة وزارة التربية والتعليم — {MOE_TERM_LABEL}. الروابط مباشرة من موقع الوزارة،
          والكتب تُفتح في تاب جديد وتُنزّل من هناك. عدد الكتب: {toArabicDigits(MOE_BOOKS.length)}.
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-800">من الوزارة مباشرة</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">الترم الأول</span>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-800">الترم الثاني لسه متنشرش على المكتبة</span>
        </div>
      </div>

      {grades.map(({ grade, books }) => (
        <section key={grade}>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <Icon name="book" className="h-5 w-5 text-teal-600" />
            {grade}
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
              {toArabicDigits(books.length)}
            </span>
          </h2>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {books.map((b) => (
              <article key={b.url} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold leading-snug text-slate-900">{subjectLabel(b.subject)}</h3>
                  <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">PDF</span>
                </div>
                <p className="mt-1 flex-1 text-xs text-slate-500">كتاب الطالب · {toArabicDigits(b.sizeMb)} م.ب</p>
                <a
                  href={b.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                >
                  افتحي الكتاب
                  <Icon name="external" className="h-3.5 w-3.5" />
                </a>
              </article>
            ))}
          </div>
        </section>
      ))}

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <b>ملاحظة:</b> الكتب من موقع الوزارة ومتاحة للجميع، والمنصة بتجمعها في مكان واحد بس. لو كتاب مش بيفتح،
        جرّبي تاني بعد شوية أو افتحي{" "}
        <a href={MOE_SOURCE_URL} target="_blank" rel="noreferrer" className="font-bold underline">
          مكتبة الوزارة
        </a>{" "}
        مباشرة.
      </div>

      <Link href="/dashboard/preparation" className="text-sm font-bold text-indigo-700 hover:underline">
        رجوع للتحضير ←
      </Link>
    </div>
  );
}
