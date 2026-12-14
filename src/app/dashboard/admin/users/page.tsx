import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { toArabicDigits } from "@/lib/digits";

export const dynamic = "force-dynamic";

export const metadata = { title: "حسابات المنصة — لوحة الإدارة" };

const ROLE_LABEL: Record<string, string> = {
  admin: "مسؤولة",
  teacher: "معلمة",
};

function fmtDate(d: Date) {
  const iso = d.toISOString().slice(0, 10);
  return toArabicDigits(iso);
}

export default async function AdminUsersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard/admin/users");
  // صفحة إدارية: أي حساب غير المسؤولة يشوف 404، مش تحويل ولا رسالة صلاحيات.
  if (user.role !== "admin") notFound();

  const rows = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      school: users.school,
      governorate: users.governorate,
      createdAt: users.createdAt,
    })
    .from(users)
    .orderBy(asc(users.createdAt))
    .limit(500);

  const demo = rows.filter((r) => r.email.toLowerCase().endsWith("@teachers.ai"));
  const admins = rows.filter((r) => r.role === "admin");

  return (
    <div className="animate-fade-up space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-slate-900">حسابات المنصة</h1>
          <p className="mt-1 text-sm text-slate-500">
            كل الحسابات المسجّلة على المنصة، من الأقدم للأحدث. لا تظهر كلمات المرور هنا.
          </p>
        </div>
        <Link href="/dashboard/manage" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">
          رجوع للوحة الإدارة
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-bold text-slate-500">إجمالي الحسابات</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{toArabicDigits(rows.length)}</p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-xs font-bold text-amber-700">حسابات تجريبية (@teachers.ai)</p>
          <p className="mt-1 text-2xl font-extrabold text-amber-800">{toArabicDigits(demo.length)}</p>
        </div>
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4">
          <p className="text-xs font-bold text-indigo-700">حسابات بدور مسؤولة</p>
          <p className="mt-1 text-2xl font-extrabold text-indigo-800">{toArabicDigits(admins.length)}</p>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white p-12 text-center text-slate-500">
          لا توجد حسابات بعد.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] text-right text-sm">
            <thead className="bg-slate-50 text-xs font-bold text-slate-600">
              <tr>
                <th className="px-3 py-2">#</th>
                <th className="px-3 py-2">الاسم</th>
                <th className="px-3 py-2">البريد</th>
                <th className="px-3 py-2">الدور</th>
                <th className="px-3 py-2">الفصل / المدرسة</th>
                <th className="px-3 py-2">المحافظة</th>
                <th className="px-3 py-2">تاريخ الإنشاء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => {
                const isDemo = r.email.toLowerCase().endsWith("@teachers.ai");
                return (
                  <tr key={r.id} className={isDemo ? "bg-amber-50/60" : undefined}>
                    <td className="px-3 py-2 text-slate-400">{toArabicDigits(r.id)}</td>
                    <td className="px-3 py-2 font-semibold text-slate-800">{r.name}</td>
                    <td className="px-3 py-2 text-slate-700" dir="ltr">
                      <span className="block text-right">{r.email}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          r.role === "admin" ? "bg-indigo-100 text-indigo-800" : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {ROLE_LABEL[r.role] ?? r.role}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-slate-600">{r.school || "—"}</td>
                    <td className="px-3 py-2 text-slate-600">{r.governorate || "—"}</td>
                    <td className="px-3 py-2 text-slate-600" dir="ltr">
                      <span className="block text-right">{fmtDate(r.createdAt)}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-xs leading-relaxed text-slate-500">
        الحسابات المعلّمة بخلفية صفراء إيميلها ينتهي بـ<code dir="ltr">@teachers.ai</code> — وهي حسابات تجريبية قديمة.
        حذف أي حساب قرار المسؤولة، ولا يتم من هذه الصفحة.
      </p>
    </div>
  );
}
