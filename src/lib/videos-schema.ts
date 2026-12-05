import { sql } from "drizzle-orm";
import { db } from "@/db";

/**
 * جداول «فصلنا» تُنشأ تلقائيًا أول مرة، حتى تعمل الصفحة على قاعدة البيانات
 * الحقيقية من غير خطوة يدوية.
 */
const STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS video_lessons (
    id serial PRIMARY KEY,
    author_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    author_name text NOT NULL DEFAULT '',
    title text NOT NULL,
    grade integer NOT NULL DEFAULT 1,
    subject text NOT NULL DEFAULT '',
    video_url text NOT NULL,
    platform text NOT NULL DEFAULT '',
    description text NOT NULL DEFAULT '',
    status text NOT NULL DEFAULT 'pending',
    views integer NOT NULL DEFAULT 0,
    created_at timestamptz NOT NULL DEFAULT now(),
    reviewed_at timestamptz
  )`,
  `CREATE INDEX IF NOT EXISTS video_lessons_status_idx ON video_lessons (status)`,
  `CREATE INDEX IF NOT EXISTS video_lessons_grade_subject_idx ON video_lessons (grade, subject)`,
  `CREATE TABLE IF NOT EXISTS video_comments (
    id serial PRIMARY KEY,
    lesson_id integer NOT NULL REFERENCES video_lessons(id) ON DELETE CASCADE,
    author_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    author_name text NOT NULL DEFAULT '',
    text text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS video_comments_lesson_idx ON video_comments (lesson_id)`,
];

let ready: Promise<void> | null = null;

async function run() {
  for (const statement of STATEMENTS) {
    await db.execute(sql.raw(statement));
  }
}

export function ensureVideoSchema(): Promise<void> {
  if (!ready) {
    ready = run().catch((error) => {
      ready = null;
      throw error;
    });
  }
  return ready;
}
