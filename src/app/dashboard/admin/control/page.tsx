import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { ControlDesk } from "@/components/ControlDesk";

export const dynamic = "force-dynamic";

// صفحة خاصة بحساب المعلمة: لا تُفهرس ولا تُعرض لزائرة.
export const metadata = {
  title: "كنترول الامتحانات — منصة معلمات التعليم المجتمعي",
  robots: { index: false, follow: false },
};

export default async function ControlPage() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <div className="mx-auto max-w-md animate-fade-up rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-5xl">🔐</p>
        <h1 className="mt-3 text-xl font-extrabold text-slate-900">كنترول الامتحانات</h1>
        <p className="mt-2 text-sm text-slate-500">
          بيانات التلاميذ والدرجات خاصة بحساب المعلمة. سجّلي الدخول لتفتحي الكنترول.
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <Link
            href="/login?next=/dashboard/admin/control"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white"
          >
            تسجيل الدخول
          </Link>
          <Link
            href="/register"
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700"
          >
            حساب جديد
          </Link>
        </div>
      </div>
    );
  }
  return <ControlDesk userName={user.name} />;
}
