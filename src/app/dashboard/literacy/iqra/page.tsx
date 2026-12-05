import { IqraApp } from "@/components/IqraApp";

export const metadata = { title: "أقرأ وأكتب — القراءة والكتابة" };

export default function IqraPage() {
  return (
    <div className="animate-fade-up space-y-4">
      <div className="rounded-3xl bg-gradient-to-l from-amber-500 via-orange-500 to-rose-500 p-5 text-white shadow-xl">
        <p className="text-xs text-white/80">قسم القراءة والكتابة</p>
        <h1 className="mt-1 text-2xl font-extrabold">📚 أقرأ وأكتب</h1>
        <p className="mt-1 text-sm text-white/90">
          مكتبة الحروف والحركات والمدود والكلمات والجمل، وأوراق عمل تتطبع من المتصفح مقاس A4 بخط كبير.
        </p>
      </div>
      <IqraApp />
    </div>
  );
}
