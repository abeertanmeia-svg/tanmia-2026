/**
 * مولّد التحضير متعدد الصفوف — منطق مشترك بين الواجهة وواجهة الخادم.
 * مبني على مولّد «ملتقى مدارس التعليم المجتمعي»: درس + مادة + الصفوف في الحصة
 * نفسها ← أهداف لكل صف، أنشطة موزّعة بالوقت، تقويم.
 */

export const GRADES = ["الصف الأول", "الصف الثاني", "الصف الثالث", "الصف الرابع", "الصف الخامس", "الصف السادس"];

export const GRADE_PRESETS = [
  { label: "الأول والثاني والثالث", grades: [0, 1, 2] },
  { label: "الرابع والخامس", grades: [3, 4] },
  { label: "السادس", grades: [5] },
];

export const PREP_SUBJECTS = [
  "القرآن الكريم",
  "التربية الإسلامية",
  "اللغة العربية",
  "الرياضيات",
  "العلوم",
  "الاجتماعيات",
  "اللغة الإنجليزية",
  "المهارات الحياتية",
  "التربية الفنية",
];

export const DURATIONS = [40, 45, 60, 90];

export type PrepMeta = {
  lesson: string;
  subject: string;
  grades: string[];
  duration: number;
  date: string;
  notes?: string;
};

export type PrepObjective = { grade: string; items: string[] };
export type PrepActivity = { title: string; grouping: string; minutes: number | null; steps: string[] };
export type PrepAssessment = { kind: string; text: string };

export type LessonPlan = {
  lesson: string;
  subject: string;
  grades: string[];
  duration: number;
  date: string;
  teacherNotes: string;
  overview: string;
  objectives: PrepObjective[];
  materials: string[];
  warmup: string;
  activities: PrepActivity[];
  differentiation: string;
  assessment: PrepAssessment[];
  homework: string;
  closure: string;
  aiNotes: string;
  generatedAt: string;
};

const asText = (v: unknown) => (typeof v === "string" ? v.trim() : v == null ? "" : String(v));

const asList = (v: unknown) => {
  if (Array.isArray(v)) return v.map(asText).filter(Boolean);
  if (typeof v === "string" && v.trim()) return [v.trim()];
  return [];
};

/** الأمر نفسه الذي كان يرسله تطبيق الملتقى إلى الذكاء الاصطناعي. */
export function buildPrepPrompt(meta: PrepMeta) {
  const gradeNames = meta.grades.join("، ");
  return `أنتِ خبيرة مناهج وطرائق تدريس في مدارس التعليم المجتمعي (صفوف متعددة المستويات تُدرَّس معًا في حصة واحدة).

أعدّي خطة درس عربية عملية جاهزة للتنفيذ من المعلمة في الفصل.

بيانات الدرس:
- عنوان الدرس: ${meta.lesson}
- المادة: ${meta.subject}
- الصفوف الموجودة في الحصة نفسها: ${gradeNames}
- مدة الحصة: ${meta.duration} دقيقة
${meta.notes ? `- ملاحظات المعلمة: ${meta.notes}` : ""}

أعيدي النتيجة بصيغة JSON فقط، بهذه المفاتيح بالضبط:
{
  "overview": "ملخص من سطرين لمحتوى الدرس وأهميته",
  "objectives": [{ "grade": "الصف الأول", "items": ["هدف سلوكي قابل للقياس", "هدف آخر"] }],
  "materials": ["وسيلة أو أداة يحتاجها الدرس"],
  "warmup": "تمهيد قصير يجذب انتباه التلاميذ (٣-٤ أسطر)",
  "activities": [{ "title": "اسم النشاط", "grouping": "جماعي | ثنائي | فردي", "minutes": 10, "steps": ["خطوة", "خطوة"] }],
  "differentiation": "كيف تُدار الصفوف المختلفة داخل الحصة الواحدة، وكيف تُتاح أنشطة متدرجة لكل مستوى",
  "assessment": [{ "kind": "سؤال شفهي | ورقة عمل | ملاحظة أداء", "text": "التقويم نفسه بصياغة قابلة للتنفيذ" }],
  "homework": "واجب منزلي قصير مناسب لكل مستوى",
  "closure": "خاتمة الحصة وتلخيصها",
  "notes": "ملاحظة أو تحذير للمعلمة عند التنفيذ"
}

شروط:
- العربية الفصحى الميسّرة.
- لكل صف مذكور: من هدفين إلى أربعة أهداف سلوكية قابلة للقياس.
- وزن الأنشطة والزمن ليتناسب مع ${meta.duration} دقيقة، مع تقسيم الوقت بين المستويات.
- الأنشطة واقعية بأدوات بسيطة متوفرة في مدارس التعليم المجتمعي.
- لا تُضيفي أي نص خارج JSON.`;
}

function normalizeObjectives(raw: unknown, grades: string[]): PrepObjective[] {
  const out: PrepObjective[] = [];
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (item && typeof item === "object") {
        const obj = item as Record<string, unknown>;
        const items = asList(obj.items ?? obj.objectives ?? obj.text);
        if (!items.length) continue;
        out.push({ grade: asText(obj.grade) || grades[0] || "الأهداف", items });
      } else {
        const text = asText(item);
        if (text) out.push({ grade: grades[0] || "الأهداف", items: [text] });
      }
    }
  }
  return out;
}

function normalizeActivities(raw: unknown): PrepActivity[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((a) => {
      if (!a) return null;
      if (typeof a === "string") return { title: a.trim(), grouping: "", minutes: null, steps: [] };
      const obj = a as Record<string, unknown>;
      const minutes = Number(obj.minutes);
      return {
        title: asText(obj.title ?? obj.name) || "نشاط",
        grouping: asText(obj.grouping ?? obj.type),
        minutes: Number.isFinite(minutes) && minutes > 0 ? minutes : null,
        steps: asList(obj.steps ?? obj.text),
      };
    })
    .filter((x): x is PrepActivity => Boolean(x));
}

function normalizeAssessment(raw: unknown): PrepAssessment[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((a) => {
      if (!a) return null;
      if (typeof a === "string") return { kind: "تقويم", text: a.trim() };
      const obj = a as Record<string, unknown>;
      return { kind: asText(obj.kind ?? obj.type) || "تقويم", text: asText(obj.text ?? obj.question ?? obj.value) };
    })
    .filter((x): x is PrepAssessment => Boolean(x && x.text));
}

export function normalizeLesson(json: unknown, meta: PrepMeta): LessonPlan {
  const data = (json && typeof json === "object" ? json : {}) as Record<string, unknown>;
  return {
    lesson: meta.lesson.trim(),
    subject: meta.subject.trim(),
    grades: meta.grades,
    duration: meta.duration,
    date: meta.date,
    teacherNotes: (meta.notes || "").trim(),
    overview: asText(data.overview),
    objectives: normalizeObjectives(data.objectives, meta.grades),
    materials: asList(data.materials),
    warmup: asText(data.warmup),
    activities: normalizeActivities(data.activities),
    differentiation: asText(data.differentiation),
    assessment: normalizeAssessment(data.assessment),
    homework: asText(data.homework),
    closure: asText(data.closure),
    aiNotes: asText(data.notes),
    generatedAt: new Date().toISOString(),
  };
}

/** قالب منظّم للتعبئة اليدوية حين لا يوجد مفتاح ذكاء اصطناعي — بلا محتوى مُختلق. */
export function offlinePlan(meta: PrepMeta): LessonPlan {
  return {
    lesson: meta.lesson.trim(),
    subject: meta.subject.trim(),
    grades: meta.grades,
    duration: meta.duration,
    date: meta.date,
    teacherNotes: (meta.notes || "").trim(),
    overview: "قالب منظّم: اكتبي هنا سطرين عن محتوى الدرس وأهميته.",
    objectives: meta.grades.map((g) => ({ grade: g, items: ["اكتبي هدفًا سلوكيًا واحدًا على الأقل لهذا الصف."] })),
    materials: ["اكتبي الوسائل المتاحة (بطاقات، أغطية زجاجات، رمل، صلصال…)"],
    warmup: "اكتبي تمهيدًا قصيرًا (٣-٤ أسطر) يجذب انتباه التلاميذ.",
    activities: [
      { title: "نشاط مع المعلمة", grouping: "جماعي", minutes: Math.round(meta.duration * 0.35), steps: ["خطوة أولى", "خطوة ثانية"] },
      { title: "نشاط مستقل لكل صف", grouping: "فردي", minutes: Math.round(meta.duration * 0.4), steps: ["مهمة لكل صف حسب مستواه"] },
      { title: "ختام وتقويم", grouping: "جماعي", minutes: Math.round(meta.duration * 0.25), steps: ["مراجعة سريعة", "سؤال تقويم"] },
    ],
    differentiation: "وزّعي الصفوف على محطات، وحددي متى تكون المعلمة مع كل مجموعة وماذا تفعل البقية.",
    assessment: meta.grades.map((g) => ({ kind: "ملاحظة أداء", text: `ماذا ألاحظ على أطفال ${g} في نهاية الحصة؟` })),
    homework: "واجب قصير من ٥ دقائق بوسائل البيت.",
    closure: "تلخيص الحصة وسؤال ختامي.",
    aiNotes: "",
    generatedAt: new Date().toISOString(),
  };
}

export function formatArabicDate(value: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  try {
    return d.toLocaleDateString("ar-EG-u-nu-latn", { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

/** نص الخطة كـ Markdown — للحفظ في المكتبة والنسخ. */
export function lessonToMarkdown(plan: LessonPlan) {
  const lines: string[] = [];
  lines.push(`## بيانات الدرس`);
  lines.push(`- **الدرس:** ${plan.lesson}`);
  lines.push(`- **المادة:** ${plan.subject}`);
  lines.push(`- **الصفوف في الحصة نفسها:** ${plan.grades.join("، ")}`);
  lines.push(`- **مدة الحصة:** ${plan.duration} دقيقة`);
  if (plan.date) lines.push(`- **تاريخ الحصة:** ${formatArabicDate(plan.date)}`);
  if (plan.teacherNotes) lines.push(`- **ملاحظات المعلمة:** ${plan.teacherNotes}`);

  if (plan.overview) lines.push("", "## نظرة عامة", plan.overview);

  if (plan.objectives.length) {
    lines.push("", "## الأهداف");
    for (const group of plan.objectives) {
      lines.push(`**${group.grade}**`);
      for (const item of group.items) lines.push(`- ${item}`);
    }
  }

  if (plan.materials.length) {
    lines.push("", "## الوسائل والأدوات");
    for (const m of plan.materials) lines.push(`- ${m}`);
  }

  if (plan.warmup) lines.push("", "## التمهيد", plan.warmup);

  if (plan.activities.length) {
    lines.push("", "## الأنشطة الموزّعة بالوقت");
    lines.push("| # | النشاط | التنظيم | الزمن | الخطوات |");
    lines.push("|---|---|---|---|---|");
    plan.activities.forEach((a, i) => {
      lines.push(`| ${i + 1} | ${a.title} | ${a.grouping || "—"} | ${a.minutes ? `${a.minutes} د` : "—"} | ${a.steps.join(" / ") || "—"} |`);
    });
  }

  if (plan.differentiation) lines.push("", "## إدارة الصفوف المختلفة", plan.differentiation);

  if (plan.assessment.length) {
    lines.push("", "## التقويم");
    lines.push("| النوع | التقويم |");
    lines.push("|---|---|");
    for (const a of plan.assessment) lines.push(`| ${a.kind} | ${a.text} |`);
  }

  if (plan.homework) lines.push("", "## الواجب", plan.homework);
  if (plan.closure) lines.push("", "## الخاتمة", plan.closure);
  if (plan.aiNotes) lines.push("", "## ملاحظة للمعلمة", plan.aiNotes);

  lines.push("", "---", "أُعدّ بمساعدة «مولّد التحضير متعدد الصفوف» — مبادرة معلمات مبدعات بالذكاء الاصطناعي.");
  return lines.join("\n");
}

/** نص عادي للنسخ السريع إلى واتساب. */
export function lessonToText(plan: LessonPlan) {
  return lessonToMarkdown(plan)
    .replace(/^## /gm, "■ ")
    .replace(/^\| ?-+.*$/gm, "")
    .replace(/\*\*/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
