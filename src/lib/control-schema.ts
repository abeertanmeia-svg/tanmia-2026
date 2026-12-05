import { sql } from "drizzle-orm";
import { db } from "@/db";

/**
 * جداول الكنترول خاصة بالمعلمة ومفصولة عن جداول الموارد العامة.
 * تُنشأ تلقائيًا أول مرة (CREATE TABLE IF NOT EXISTS) حتى تعمل الصفحة على
 * قاعدة البيانات الحقيقية من غير خطوة يدوية.
 */
const STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS control_settings (
    user_id integer PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    school_name text NOT NULL DEFAULT '',
    academic_year text NOT NULL DEFAULT '',
    term text NOT NULL DEFAULT '',
    open boolean NOT NULL DEFAULT true,
    updated_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS control_students (
    id serial PRIMARY KEY,
    user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name text NOT NULL,
    grade integer NOT NULL DEFAULT 1,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS control_students_user_grade_idx ON control_students (user_id, grade)`,
  `CREATE TABLE IF NOT EXISTS control_exams (
    id serial PRIMARY KEY,
    user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name text NOT NULL,
    subject text NOT NULL DEFAULT '',
    grade integer NOT NULL DEFAULT 1,
    max_score integer NOT NULL DEFAULT 100,
    exam_date text NOT NULL DEFAULT '',
    term text NOT NULL DEFAULT '',
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS control_exams_user_idx ON control_exams (user_id)`,
  `CREATE TABLE IF NOT EXISTS control_marks (
    id serial PRIMARY KEY,
    user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exam_id integer NOT NULL REFERENCES control_exams(id) ON DELETE CASCADE,
    student_id integer NOT NULL REFERENCES control_students(id) ON DELETE CASCADE,
    score integer NOT NULL DEFAULT 0,
    updated_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS control_marks_exam_student_uq ON control_marks (exam_id, student_id)`,
  `CREATE INDEX IF NOT EXISTS control_marks_user_idx ON control_marks (user_id)`,
];

let ready: Promise<void> | null = null;

async function run() {
  for (const statement of STATEMENTS) {
    await db.execute(sql.raw(statement));
  }
}

export function ensureControlSchema(): Promise<void> {
  if (!ready) {
    ready = run().catch((error) => {
      // لا نخزّن فشلًا دائمًا: المحاولة القادمة تعيد الإنشاء.
      ready = null;
      throw error;
    });
  }
  return ready;
}
