import { formatArabicDate, type LessonPlan } from "@/lib/prep";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="break-inside-avoid">
      <div className="mb-2 flex items-center gap-2">
        <span className="h-5 w-1.5 rounded-full bg-indigo-500" />
        <h2 className="text-base font-bold text-slate-900 md:text-lg">{title}</h2>
      </div>
      <div className="pr-1 text-sm leading-8 text-slate-700 md:text-[15px]">{children}</div>
    </section>
  );
}

/** ورقة التحضير — للقراءة والطباعة. لا تحتوي أي بيانات شخصية. */
export function PrepSheet({ plan }: { plan: LessonPlan }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-8 print:border-0 print:shadow-none">
      <header className="border-b border-slate-200 pb-4">
        <p className="text-[11px] font-bold tracking-[0.2em] text-indigo-600">معلمات مبدعات بالذكاء الاصطناعي · التعليم المجتمعي</p>
        <h1 className="mt-2 font-display text-2xl text-slate-900 md:text-3xl">خطة درس</h1>
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs md:grid-cols-4">
          <div className="rounded-2xl bg-indigo-50 p-3">
            <p className="text-[10px] font-bold text-indigo-600">الدرس</p>
            <p className="mt-1 font-bold text-slate-900">{plan.lesson}</p>
          </div>
          <div className="rounded-2xl bg-fuchsia-50 p-3">
            <p className="text-[10px] font-bold text-fuchsia-700">المادة</p>
            <p className="mt-1 font-bold text-slate-900">{plan.subject}</p>
          </div>
          <div className="rounded-2xl bg-amber-50 p-3">
            <p className="text-[10px] font-bold text-amber-700">مدة الحصة</p>
            <p className="mt-1 font-bold text-slate-900">{plan.duration} دقيقة</p>
          </div>
          <div className="rounded-2xl bg-slate-100 p-3">
            <p className="text-[10px] font-bold text-slate-600">التاريخ</p>
            <p className="mt-1 font-bold text-slate-900">{formatArabicDate(plan.date) || "—"}</p>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {plan.grades.map((g) => (
            <span key={g} className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-700">
              {g}
            </span>
          ))}
        </div>
        {plan.teacherNotes && <p className="mt-2 text-xs text-slate-500">ملاحظات المعلمة: {plan.teacherNotes}</p>}
      </header>

      <div className="mt-5 space-y-6">
        {plan.overview && (
          <Section title="نظرة عامة">
            <p>{plan.overview}</p>
          </Section>
        )}

        {plan.objectives.length > 0 && (
          <Section title="الأهداف لكل صف">
            <div className="grid gap-3 sm:grid-cols-2">
              {plan.objectives.map((group) => (
                <div key={group.grade} className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-3">
                  <p className="mb-1 font-bold text-indigo-800">{group.grade}</p>
                  <ul className="list-disc space-y-1 pr-5 leading-7">
                    {group.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
        )}

        {plan.materials.length > 0 && (
          <Section title="الوسائل والأدوات">
            <div className="flex flex-wrap gap-2">
              {plan.materials.map((m, i) => (
                <span key={i} className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1 text-[13px] text-amber-900">
                  {m}
                </span>
              ))}
            </div>
          </Section>
        )}

        {plan.warmup && (
          <Section title="التمهيد">
            <p>{plan.warmup}</p>
          </Section>
        )}

        {plan.activities.length > 0 && (
          <Section title="الأنشطة موزّعة بالوقت">
            {/* الهاتف: بطاقات مرتّبة عموديًا بلا تمرير أفقي */}
            <ul className="space-y-2 md:hidden">
              {plan.activities.map((a, i) => (
                <li key={i} className="rounded-2xl border border-slate-200 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-slate-900">
                      {i + 1}. {a.title}
                    </p>
                    <span className="shrink-0 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700">
                      {a.minutes ? `${a.minutes} د` : "—"}
                    </span>
                  </div>
                  {a.grouping && <p className="mt-0.5 text-[11px] text-slate-500">{a.grouping}</p>}
                  {a.steps.length > 0 && (
                    <ol className="mt-1 list-decimal space-y-0.5 pr-5 text-[13px] leading-7">
                      {a.steps.map((s, j) => (
                        <li key={j}>{s}</li>
                      ))}
                    </ol>
                  )}
                </li>
              ))}
            </ul>
            {/* الشاشات الكبيرة: جدول */}
            <div className="hidden md:block">
              <table className="w-full border-collapse text-[13px]">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="border border-slate-200 p-2 text-right">#</th>
                    <th className="border border-slate-200 p-2 text-right">النشاط</th>
                    <th className="border border-slate-200 p-2 text-right">التنظيم</th>
                    <th className="border border-slate-200 p-2 text-right">الزمن</th>
                    <th className="border border-slate-200 p-2 text-right">الخطوات</th>
                  </tr>
                </thead>
                <tbody>
                  {plan.activities.map((a, i) => (
                    <tr key={i}>
                      <td className="border border-slate-200 p-2">{i + 1}</td>
                      <td className="border border-slate-200 p-2 font-semibold">{a.title}</td>
                      <td className="border border-slate-200 p-2">{a.grouping || "—"}</td>
                      <td className="border border-slate-200 p-2 whitespace-nowrap">{a.minutes ? `${a.minutes} د` : "—"}</td>
                      <td className="border border-slate-200 p-2">{a.steps.join(" / ") || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        )}

        {plan.differentiation && (
          <Section title="إدارة الصفوف المختلفة">
            <p>{plan.differentiation}</p>
          </Section>
        )}

        {plan.assessment.length > 0 && (
          <Section title="التقويم">
            <ul className="space-y-2">
              {plan.assessment.map((a, i) => (
                <li key={i} className="flex flex-wrap items-start gap-2">
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">{a.kind}</span>
                  <span className="flex-1 leading-7">{a.text}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {(plan.homework || plan.closure) && (
          <div className="grid gap-4 sm:grid-cols-2">
            {plan.homework && (
              <Section title="الواجب">
                <p>{plan.homework}</p>
              </Section>
            )}
            {plan.closure && (
              <Section title="الخاتمة">
                <p>{plan.closure}</p>
              </Section>
            )}
          </div>
        )}

        {plan.aiNotes && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-xs font-bold text-amber-800">ملاحظة للمعلمة عند التنفيذ</p>
            <p className="mt-1 text-sm leading-7 text-amber-900">{plan.aiNotes}</p>
          </div>
        )}
      </div>

      <footer className="mt-6 border-t border-slate-200 pt-3 text-[11px] text-slate-400">
        أُعدّ بمولّد التحضير متعدد الصفوف — منصة معلمات التعليم المجتمعي. راجعي الخطة قبل التنفيذ؛ القرار التربوي يبقى للمعلمة.
      </footer>
    </article>
  );
}
