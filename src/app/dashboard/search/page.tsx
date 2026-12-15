import { getCurrentUser } from "@/lib/auth";
import { listResources } from "@/lib/resources";
import { ResourceCard } from "@/components/ResourceCard";

export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; grade?: string; subject?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim().slice(0, 100);
  const grade = (sp.grade ?? "").trim();
  const subject = (sp.subject ?? "").trim().slice(0, 60);
  const user = await getCurrentUser();
  const viewer = user ? { id: user.id, role: user.role } : null;
  const term = [q, subject].filter(Boolean).join(" ");
  const active = !!(term || grade);

  let results = active
    ? await listResources({ q: term || undefined, gradeGroup: grade || undefined, limit: 60 }, viewer)
    : [];
  let fallback = false;

  // التصنيف بالصفوف لسه مش مكتمل: لو الفلتر طلّع صفر، نرجّع نتائج الكلمة بس
  // بدل ما نعرض شاشة فاضية، مع سطر يوضّح ده للمعلمة.
  if (active && results.length === 0 && (grade || subject) && term) {
    const keywordOnly = await listResources({ q: term, limit: 60 }, viewer);
    if (keywordOnly.length > 0) {
      results = keywordOnly;
      fallback = true;
    }
  }

  const label = [grade, subject, q].filter(Boolean).join(" · ");
  return (
    <div className="animate-fade-up space-y-5">
      <form action="/dashboard/search" className="flex gap-2">
        {grade ? <input type="hidden" name="grade" value={grade} /> : null}
        {subject ? <input type="hidden" name="subject" value={subject} /> : null}
        <input
          name="q"
          defaultValue={q}
          autoFocus
          placeholder="ابحثي في كل الأقسام: عنوان، وسم، كلمة..."
          className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
        />
        <button className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white">🔍 بحث</button>
      </form>
      {active && <p className="text-sm text-slate-500">{results.length} نتيجة لـ «{label}»</p>}
      {fallback && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
          التصنيف بالصفوف لسه مش مكتمل — دي نتائج البحث بالكلمة.
        </p>
      )}
      {!active ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white p-12 text-center text-slate-500">
          <p className="text-4xl">🔍</p>
          <p className="mt-2 text-sm">اكتبي كلمة مثل: الحروف، الكسور، جدول الضرب، استمارة...</p>
        </div>
      ) : results.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white p-12 text-center">
          <p className="text-4xl">🤔</p>
          <p className="mt-2 font-bold text-slate-900">لا توجد نتائج</p>
          <p className="mt-1 text-sm text-slate-500">
            {grade
              ? "مفيش موارد متسجلة للصف ده لحد دلوقتي، ومفيش نتائج بالكلمة كمان — جرّبي كلمة تانية، أو اتصفحي الأقسام من لوحة المنصة."
              : "جرّبي كلمة أقصر أو مرادفاً آخر."}
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2 text-sm font-bold">
            <a href="/dashboard" className="rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">افتحي لوحة المنصة</a>
            <a href="/" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-slate-700 hover:bg-slate-50">الرئيسية</a>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {results.map((r) => <ResourceCard key={r.id} item={r} showSection loggedIn={!!user} />)}
        </div>
      )}
    </div>
  );
}
