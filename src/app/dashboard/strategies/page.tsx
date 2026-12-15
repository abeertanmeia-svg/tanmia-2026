import type { Metadata } from "next";
import { StrategiesStudio } from "@/components/StrategiesStudio";
import { aiConfigured } from "@/lib/ai";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "استراتيجيات الدرس — أوراق وأنشطة وألعاب جاهزة",
};

export default function StrategiesPage() {
  const ai = aiConfigured();

  return (
    <div className="animate-fade-up space-y-6">
      <div className="rounded-3xl bg-gradient-to-l from-indigo-600 via-violet-600 to-indigo-600 p-6 text-white shadow-xl">
        <h1 className="font-display text-2xl leading-snug">استراتيجيات الدرس</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90">
          اختاري الصف والمادة واكتبي عنوان الدرس، وتطلعلك استراتيجية تدريس مناسبة، وورقة عمل جاهزة للطباعة A4،
          وأنشطة لثلاثة مستويات في نفس الحصة، وألعاب سريعة بخامات بسيطة.
        </p>
      </div>

      {!ai && (
        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
          <b>التوليد الذكي مش مفعّل دلوقتي</b> (مفتاح Gemini مش مضبوط في إعدادات المنصة). الأداة شغالة عادي بقوالب
          جاهزة مجرّبة، وأول ما المفتاح يتضاف هتولّد خطة مخصّصة لدرسك.
        </p>
      )}

      <StrategiesStudio />

      <p className="text-xs leading-relaxed text-slate-500">
        الأداة لا تخزّن أي شيء: الخطة تظهر على شاشتك وتتطبع فقط، ولا تُحفظ أسماء أو بيانات طالبات. المفتاح محفوظ على
        السيرفر، ومفيش أي خانة مفاتيح في المتصفح.
      </p>
    </div>
  );
}
