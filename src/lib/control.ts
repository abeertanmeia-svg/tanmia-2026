/** كنترول الامتحانات — أنواع وثوابت ومساعدات مشتركة بين الواجهة وواجهة الخادم. */

export const CONTROL_GRADES = [
  { value: 1, label: "الصف الأول" },
  { value: 2, label: "الصف الثاني" },
  { value: 3, label: "الصف الثالث" },
  { value: 4, label: "الصف الرابع" },
  { value: 5, label: "الصف الخامس" },
  { value: 6, label: "الصف السادس" },
];

export const CONTROL_SUBJECTS = [
  "القرآن الكريم",
  "التربية الدينية",
  "اللغة العربية",
  "الرياضيات",
  "العلوم",
  "الدراسات الاجتماعية",
  "اللغة الإنجليزية",
  "المهارات الحياتية",
];

export const CONTROL_TERMS = ["الفصل الدراسي الأول", "الفصل الدراسي الثاني"];

export const PASS_RATIO = 0.5;

export function gradeLabel(value: number) {
  return CONTROL_GRADES.find((g) => g.value === Number(value))?.label ?? `الصف ${value}`;
}

export function formatExamDate(value: string) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  try {
    return d.toLocaleDateString("ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return value;
  }
}

export type ControlSettings = { schoolName: string; academicYear: string; term: string; open: boolean };
export type ControlStudent = { id: number; name: string; grade: number };
export type ControlExam = {
  id: number;
  name: string;
  subject: string;
  grade: number;
  maxScore: number;
  examDate: string;
  term: string;
};
export type ControlMark = { examId: number; studentId: number; score: number };

export type ControlData = {
  settings: ControlSettings;
  students: ControlStudent[];
  exams: ControlExam[];
  marks: ControlMark[];
};

export const EMPTY_CONTROL_DATA: ControlData = {
  settings: { schoolName: "", academicYear: "", term: CONTROL_TERMS[0], open: true },
  students: [],
  exams: [],
  marks: [],
};

export type ExamStats = {
  count: number;
  average: number;
  highest: number;
  lowest: number;
  passRate: number;
  passed: number;
};

/** إحصاءات اختبار واحد من الدرجات المسجّلة فقط. */
export function examStats(marks: ControlMark[], maxScore: number): ExamStats {
  const scores = marks.map((m) => m.score);
  if (!scores.length) return { count: 0, average: 0, highest: 0, lowest: 0, passRate: 0, passed: 0 };
  const total = scores.reduce((a, b) => a + b, 0);
  const passed = scores.filter((s) => s >= maxScore * PASS_RATIO).length;
  return {
    count: scores.length,
    average: Math.round((total / scores.length) * 10) / 10,
    highest: Math.max(...scores),
    lowest: Math.min(...scores),
    passRate: Math.round((passed / scores.length) * 100),
    passed,
  };
}

export function markFor(marks: ControlMark[], examId: number, studentId: number): number | null {
  const found = marks.find((m) => m.examId === examId && m.studentId === studentId);
  return found ? found.score : null;
}
