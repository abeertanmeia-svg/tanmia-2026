import Link from "next/link";
import { Suspense } from "react";
import { AuthForm } from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <>
      <h1 className="text-2xl font-extrabold text-slate-900">مرحباً بك 👋</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">سجّلي الدخول بحسابك لإضافة المحتوى والتعليق، أو تصفحي المنصة بدون تسجيل.</p>
      <Suspense>
        <AuthForm />
      </Suspense>
      <p className="mt-2 text-center text-sm">
        <Link href="/dashboard" className="text-slate-500 hover:text-indigo-600">
          أو تصفحي المنصة بدون تسجيل ←
        </Link>
      </p>
    </>
  );
}
