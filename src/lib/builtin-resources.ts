import raw from "@/data/builtin-resources.json";
import type { Section } from "@/db/schema";
import type { FileTypeKey } from "./sections";
import type { ResourceDTO } from "./resources";

/**
 * موارد المنصة المبنية داخل الكود.
 *
 * قاعدة البيانات في الإنتاج بتبدأ فاضية، فكل الأقسام بتظهر «لا يوجد مورد» حتى لو
 * المحتوى موجود في المستودع نفسه (تطبيقات، وسائل، بوسترات، كتب وزارة، تحضير).
 * الملف ده بيحوّل جرد المحتوى (src/data/builtin-resources.json) لموارد تُقرأ
 * مع موارد قاعدة البيانات، فالصفحات والبحث والفلترة تشتغل من غير قاعدة بيانات.
 *
 * الأرقام سالبة عشان تفرّق عن موارد القاعدة، ومفيش عليها تعليقات ولا حفظ
 * ولا تعديل — دي محتوى ثابت بيتحدّث من الكود.
 */

type RawResource = {
  n: number;
  title: string;
  type: string;
  sectionName: string;
  slug: string;
  grade: string;
  subject: string;
  source: string;
  url: string;
  path: string;
  phase: string;
  status: string;
  note: string;
  level?: string;
};

const RAW: RawResource[] = (raw as { resources: RawResource[] }).resources;

/** الصفوف كلها — قيمة مخزّنة في قاعدة البيانات زي ما هي. */
export const ALL_GRADES = "جميع الصفوف (متعدد المستويات)";
const BASE_DATE = "2026-12-17T08:00:00.000Z";

const TYPE_BY_EXT: [RegExp, FileTypeKey][] = [
  [/\.pdf($|\?)/i, "pdf"],
  [/\.(jpe?g|png|webp|gif)($|\?)/i, "image"],
  [/\.html?($|\?)/i, "html"],
  [/\.docx?($|\?)/i, "word"],
  [/\.pptx?($|\?)/i, "ppt"],
  [/(youtu\.?be|\.mp4)($|\?)/i, "video"],
];

export function builtinFileType(url: string): FileTypeKey {
  for (const [re, key] of TYPE_BY_EXT) if (re.test(url)) return key;
  return "link";
}

const EXTRA_TAGS: Record<string, string[]> = {
  "/tools/certificates.html": ["شهادة", "شهادات", "تكريم", "مراجعة"],
  "/library/certificates-tool.html": ["شهادة", "شهادات", "تكريم", "مراجعة"],
  "/tools/prep-form.html": ["تحضير", "نموذج", "خطة درس"],
  "/dashboard/preparation/prep": ["تحضير", "خطة درس", "متعدد الصفوف"],
  "/tools/class-tracker.html": ["متابعة", "حضور", "أعداد"],
  "/tools/clock-lesson.html": ["ساعة", "وقت", "رياضيات"],
  "/dashboard/kalimati": ["حروف", "كلمات", "قراءة", "كتابة"],
  "/dashboard/literacy/iqra": ["حروف", "قراءة", "كتابة", "أوراق عمل"],
  "/iqra-app.html": ["حروف", "قراءة", "كتابة", "الطالب"],
  "/dashboard/guide": ["دليل", "حروف", "محطات", "تأسيس"],
  "/dashboard/prompts": ["برومبت", "ذكاء اصطناعي"],
  "/dashboard/books": ["كتب الوزارة", "منهج"],
  "/files/tawzia-arabic-g1-6-term1-2026-2027.pdf": ["توزيع", "توزيع المنهج", "وزارة", "خطة سنوية", "عربي"],
  "/files/tawzia-math-g4-6-term1-2026-2027.pdf": ["توزيع", "توزيع المنهج", "وزارة", "خطة سنوية", "رياضيات"],
};

/** تطبيع عربي للبحث: نشيل التشكيل ونوحّد الألف والياء والتاء المربوطة والأرقام. */
export function normalizeArabic(value: string): string {
  return value
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function toResource(row: RawResource): ResourceDTO {
  // روابط المنصة نفسها تفضل نسبية عشان تشتغل في المعاينة وعلى أي دومين.
  const url = row.url.replace(/^https:\/\/tanmia-2026\.vercel\.app/, "") || "/";
  const fileType = builtinFileType(url);
  const tags = [
    row.type,
    row.source,
    row.subject,
    row.grade,
    ...(EXTRA_TAGS[row.path] ?? []),
  ].filter(Boolean);

  return {
    id: -row.n,
    section: row.slug as Section,
    title: row.title,
    summary: row.note,
    content: "",
    level: row.level ?? "",
    subject: row.subject,
    gradeGroup: row.grade,
    tags,
    aiTool: null,
    featured: false,
    status: "approved",
    authorId: 0,
    authorName: "معلمات تنمية ٢٠٢٦",
    authorGovernorate: null,
    downloads: 0,
    commentCount: 0,
    attachmentCount: 1,
    coverImageId: null,
    files: [
      {
        id: -row.n,
        kind: "link",
        mime: fileType === "pdf" ? "application/pdf" : fileType === "image" ? "image/jpeg" : fileType === "html" ? "text/html" : "",
        name: row.title,
        size: 0,
        url,
      },
    ],
    bookmarked: false,
    createdAt: BASE_DATE,
    updatedAt: BASE_DATE,
  };
}

/** المرحلتان الأولى والتانية (كتب ووسائل وبوسترات وتحضير وأدوات + التطبيقات والألعاب). */
export const BUILTIN_RESOURCES: ResourceDTO[] = RAW.filter((r) => r.phase === "1" || r.phase === "2").map(toResource);

const BY_ID = new Map(BUILTIN_RESOURCES.map((r) => [r.id, r]));

export function getBuiltinResource(id: number): ResourceDTO | null {
  return BY_ID.get(id) ?? null;
}

export type BuiltinFilter = {
  section?: Section;
  q?: string;
  level?: string;
  subject?: string;
  gradeGroup?: string;
  type?: FileTypeKey;
  authorId?: number;
  status?: "pending" | "approved";
};

function searchText(r: ResourceDTO): string {
  return normalizeArabic([r.title, r.summary, r.subject, r.gradeGroup, r.level, r.tags.join(" ")].join(" "));
}

export function filterBuiltinResources(opts: BuiltinFilter = {}): ResourceDTO[] {
  if (opts.authorId) return [];
  if (opts.status && opts.status !== "approved") return [];
  let rows = BUILTIN_RESOURCES;
  if (opts.section) rows = rows.filter((r) => r.section === opts.section);
  if (opts.gradeGroup) rows = rows.filter((r) => r.gradeGroup === opts.gradeGroup || r.gradeGroup === ALL_GRADES);
  if (opts.subject) rows = rows.filter((r) => r.subject === opts.subject);
  if (opts.level) rows = rows.filter((r) => r.level === opts.level);
  if (opts.type) rows = rows.filter((r) => builtinFileType(r.files[0]?.url ?? "") === opts.type);
  if (opts.q) {
    const tokens = normalizeArabic(opts.q).split(" ").filter(Boolean);
    if (tokens.length) rows = rows.filter((r) => { const text = searchText(r); return tokens.every((t) => text.includes(t)); });
  }
  return rows;
}

export function builtinSectionCounts(): Record<string, number> {
  const out: Record<string, number> = {};
  for (const r of BUILTIN_RESOURCES) out[r.section] = (out[r.section] ?? 0) + 1;
  return out;
}

export function builtinSubjectCounts(section: Section): Record<string, number> {
  const out: Record<string, number> = {};
  for (const r of BUILTIN_RESOURCES) if (r.section === section && r.subject) out[r.subject] = (out[r.subject] ?? 0) + 1;
  return out;
}

export function builtinLevelCounts(section: Section): Record<string, number> {
  const out: Record<string, number> = {};
  for (const r of BUILTIN_RESOURCES) if (r.section === section && r.level) out[r.level] = (out[r.level] ?? 0) + 1;
  return out;
}

export function builtinGradeCounts(section: Section): Record<string, number> {
  const out: Record<string, number> = {};
  for (const r of BUILTIN_RESOURCES) if (r.section === section && r.gradeGroup) out[r.gradeGroup] = (out[r.gradeGroup] ?? 0) + 1;
  return out;
}

export function builtinTypeCounts(section: Section): Record<"all" | FileTypeKey, number> {
  const out: Record<"all" | FileTypeKey, number> = { all: 0, pdf: 0, word: 0, ppt: 0, video: 0, image: 0, html: 0, link: 0 };
  for (const r of BUILTIN_RESOURCES) {
    if (r.section !== section) continue;
    out.all += 1;
    out[builtinFileType(r.files[0]?.url ?? "")] += 1;
  }
  return out;
}

export const BUILTIN_TOTAL = BUILTIN_RESOURCES.length;
