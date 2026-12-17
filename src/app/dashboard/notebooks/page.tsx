type Notebook = {
  title: string;
  desc: string;
  url?: string;
  note?: string;
};

// الروابط تُفتح بحساب جوجل صاحبة الدفتر. لا تُعدّل المشاركة من هنا.
const NOTEBOOKS: Notebook[] = [
  {
    title: "دفتر التحضير الأساسي - التعليم المجتمعي",
    desc: "للصفوف الأول والثاني والثالث. دفتر فارغ الآن، سنضيف إليه المصادر لاحقاً.",
    url: "https://gemini.google.com/notebook/5514e508-a0fb-423e-8c32-242063479952",
  },
  {
    title: "دليل أوامر الذكاء الاصطناعي",
    desc: "دليل بثلاثة مصادر لصياغة الأوامر (البرومبتات) التي تُستخدم في إعداد الدروس والأنشطة.",
    url: "https://gemini.google.com/notebook/8f0d933f-35b7-4df3-b3c8-c78d48707b2e",
  },
  {
    title: "دفتر الملاحظات",
    desc: "ملاحظات المبادرة وتجارب المعلمات.",
    note: "الرابط يُضاف بعد التأكد منه.",
  },
];

export default function NotebooksPage() {
  return (
    <div dir="rtl" className="mx-auto max-w-3xl space-y-6 p-4">
      <header className="rounded-2xl bg-gradient-to-l from-emerald-700 to-teal-600 p-5 text-white">
        <h1 className="text-2xl font-bold">📓 الدفاتر</h1>
        <p className="mt-1 text-sm opacity-90">
          دفاتر Gemini التي أعدّتها معلمات تنمية ٢٠٢٦ لخدمة معلمات التعليم المجتمعي.
        </p>
      </header>

      <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
        هذه الدفاتر تفتح الآن بحساب صاحبتها فقط. لن تفتح لغيرها إلا بعد مشاركتها من إعدادات
        Gemini. لا تكتبي في الدفاتر أسماء تلاميذ أو بياناتهم.
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {NOTEBOOKS.map((n) => (
          <li key={n.title} className="flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm">
            <div>
              <h2 className="text-lg font-bold text-slate-800">{n.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{n.desc}</p>
            </div>
            {n.url ? (
              <a
                href={n.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block rounded-xl bg-emerald-600 px-4 py-2 text-center font-semibold text-white hover:bg-emerald-700"
              >
                فتح الدفتر
              </a>
            ) : (
              <p className="mt-4 rounded-xl bg-slate-100 px-4 py-2 text-center text-sm text-slate-500">
                {n.note}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
