import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Icon } from "@/components/Icons";
import { toArabicDigits } from "@/lib/digits";
import { formatBytes, kindLabel, LIBRARY_GROUPS, LIBRARY_ITEMS } from "@/lib/library";

export const dynamic = "force-dynamic";

export const metadata = { title: "مكتبة الملفات — تنمية ٢٠٢٦" };

export default async function LibraryPage() {
  const user = await getCurrentUser();
  // المكتبة للمعلمات المسجّلات فقط؛ الزائرة تُحوّل لتسجيل الدخول ثم ترجع لنفس الصفحة.
  if (!user) redirect("/login?next=/dashboard/library");

  const groups = LIBRARY_GROUPS.map((name) => ({
    name,
    items: LIBRARY_ITEMS.filter((i) => i.group === name),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="animate-fade-up space-y-6">
      <div>
        <h1 className="font-display text-2xl text-slate-900">مكتبة الملفات</h1>
        <p className="mt-1 text-sm text-slate-500">
          كل ملفات الشغل محفوظة هنا على المنصة نفسها: فيديوهات الحروف، التحضير، التقارير، والملفات المضغوطة.
          تُفتح وتُنزّل من الموبايل أو الكمبيوتر، وبدون أي بيانات طالبات.
        </p>
      </div>

      {groups.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white p-12 text-center text-slate-500">
          <p className="text-4xl">📚</p>
          <p className="mt-2 font-bold text-slate-900">المكتبة لسه بتتجهّز</p>
          <p className="mt-1 text-sm">الملفات بترفع دلوقتي، وأول ما تجهز هتلاقيها هنا مقسّمة بالتصنيف.</p>
        </div>
      ) : (
        groups.map((g) => (
          <section key={g.name}>
            <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <Icon name="folder" className="h-5 w-5 text-teal-600" />
              {g.name}
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                {toArabicDigits(g.items.length)}
              </span>
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {g.items.map((item) => {
                const href = item.url ?? `/library/${item.file}`;
                const external = !!item.url;
                return (
                  <article key={item.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                      <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                        {kindLabel(item.kind)}
                      </span>
                    </div>
                    <p className="mt-1 flex-1 text-xs leading-relaxed text-slate-600">{item.description}</p>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-400">{external ? "رابط خارجي" : formatBytes(item.bytes)}</span>
                      <span className="flex gap-2">
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                        >
                          {external ? "افتحي القناة" : "فتح"}
                        </a>
                        {!external && (
                          <a
                            href={href}
                            download
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                          >
                            تنزيل
                          </a>
                        )}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))
      )}

      <p className="text-xs leading-relaxed text-slate-500">
        المكتبة تعرض ملفات جاهزة للاستخدام في الفصل. رفع ملفات جديدة بيتم من المسؤولة، والمكتبة لا تعرض أي أسماء أو بيانات طالبات.
      </p>
      <Link href="/dashboard/references" className="text-sm font-bold text-indigo-700 hover:underline">
        رجوع للمراجع ←
      </Link>
    </div>
  );
}
