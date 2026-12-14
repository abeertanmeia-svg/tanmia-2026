export type LibraryKind = "video" | "pdf" | "zip" | "html" | "csv" | "doc" | "image" | "other";

export type LibraryItem = {
  title: string;
  description: string;
  group: string;
  kind: LibraryKind;
  /** ملف داخل public/library — يُستخدم مع /library/<file> */
  file?: string;
  /** رابط خارجي بدل الملف (مثل قناة اليوتيوب) */
  url?: string;
  bytes?: number;
};

/**
 * فهرس مكتبة الملفات على المنصة.
 * الملفات تُرفع إلى public/library/ وتُضاف هنا بسطر واحد.
 * لا يحتوي الفهرس على أي بيانات طالبات ولا أسماء أو أرقام شخصية.
 */
export const LIBRARY_ITEMS: LibraryItem[] = [
  {
    group: "فيديوهات الحروف",
    title: "قناة الأطفال لمدارس التعليم المجتمعي — فيديوهات الحروف",
    description:
      "سلسلة «نلعب بالحروف» ودروس مصورة بالعامية المصرية على يوتيوب. الفيديوهات منشورة على القناة، والمنصة بتوصلك بيها بدل ما تتحمّل على الموقع.",
    kind: "video",
    url: "https://www.youtube.com/@tanmeiakids",
  },
  {
    group: "تحضير",
    title: "تحضير يوم ٢٣ — لغة عربية",
    description: "نموذج تحضير جاهز للطباعة (A4) من شغل المعلمات: أهداف الحصة والأنشطة والتقويم.",
    kind: "pdf",
    file: "prep-arabic-day23.pdf",
    bytes: 118840,
  },
  {
    group: "تحضير",
    title: "تحضير يوم ٢٣ — رياضيات",
    description: "نموذج تحضير جاهز للطباعة (A4) لمادة الرياضيات لنفس اليوم، بنفس التنسيق.",
    kind: "pdf",
    file: "prep-math-day23.pdf",
    bytes: 113014,
  },
  {
    group: "تقارير",
    title: "مقترح تطوير منصة تنمية ٢٠٢٦",
    description: "تقرير تطوير المنصة: ما تم، وما يحتاج قرارًا، وخطوات التنفيذ المقترحة.",
    kind: "pdf",
    file: "platform-development-proposal-2026.pdf",
    bytes: 245393,
  },
  {
    group: "أدوات",
    title: "أداة الشهادات والمراجعات (نسخة محفوظة)",
    description:
      "نسخة من أداة الشهادات تعمل بدون إنترنت: شهادات تقدير وكروت مراجعة تُكتب وتُطبع من الموبايل، ولا تحفظ أي بيانات.",
    kind: "html",
    file: "certificates-tool.html",
    bytes: 26866,
  },
  {
    group: "أدوات",
    title: "جدول كتب الوزارة — الصفوف الابتدائية، الترم الأول ٢٠٢٦/٢٠٢٧",
    description:
      "جدول بكل كتب الوزارة للترم الأول: الصف والمادة ونوع الكتاب وحجمه ورابط التحميل الرسمي، جاهز للفتح في Excel.",
    kind: "csv",
    file: "moe-books-primary-term1-2026-2027.csv",
    bytes: 20162,
  },
];

export const LIBRARY_GROUPS = ["فيديوهات الحروف", "تحضير", "تقارير", "أدوات", "ملفات تطوير"];

const KIND_LABEL: Record<LibraryKind, string> = {
  video: "فيديو",
  pdf: "PDF",
  zip: "ملف مضغوط",
  html: "أداة تفاعلية",
  csv: "جدول",
  doc: "مستند",
  image: "صورة",
  other: "ملف",
};

export function kindLabel(kind: LibraryKind) {
  return KIND_LABEL[kind] ?? "ملف";
}

export function formatBytes(bytes?: number) {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} م.ب`;
  return `${Math.max(1, Math.round(bytes / 1024))} ك.ب`;
}
