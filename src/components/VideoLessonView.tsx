"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { parseVideo, gradeLabel, type VideoComment, type VideoLesson } from "@/lib/videos";
import { useToast } from "./Toast";

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-indigo-400 focus:bg-white";

export function VideoLessonView({ lessonId, signedIn }: { lessonId: number; signedIn: boolean }) {
  const toast = useToast();
  const [lesson, setLesson] = useState<VideoLesson | null>(null);
  const [comments, setComments] = useState<VideoComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/videos?id=${lessonId}`, { cache: "no-store" });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "تعذر تحميل الدرس");
      setLesson(json.lesson);
      setComments(json.comments ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "تعذر تحميل الدرس");
    } finally {
      setLoading(false);
    }
  }, [lessonId]);

  useEffect(() => {
    void load();
  }, [load]);

  async function send() {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "comment.add", payload: { lessonId, text } }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "تعذر إرسال التعليق");
      setComments((prev) => [...prev, json.comment]);
      setText("");
      toast.success("تم إضافة تعليقك");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "تعذر إرسال التعليق");
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-3xl space-y-4">
        <div className="aspect-video animate-pulse rounded-3xl bg-slate-100" />
        <div className="h-24 animate-pulse rounded-3xl bg-slate-100" />
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-4xl">🎬</p>
        <h1 className="mt-3 text-lg font-extrabold text-slate-900">{error ?? "الدرس غير موجود"}</h1>
        <Link href="/dashboard/videos" className="mt-4 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white">
          رجوع إلى فصلنا
        </Link>
      </div>
    );
  }

  const parsed = parseVideo(lesson.videoUrl);

  return (
    <div className="animate-fade-up mx-auto w-full max-w-3xl space-y-4">
      <Link href="/dashboard/videos" className="inline-flex items-center gap-1 text-sm font-bold text-indigo-700">
        → رجوع إلى فصلنا
      </Link>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="aspect-video w-full bg-slate-900">
          {parsed?.embed ? (
            <iframe
              src={parsed.embed}
              title={lesson.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : parsed?.src ? (
            <video src={parsed.src} controls playsInline className="h-full w-full" />
          ) : (
            <div className="grid h-full w-full place-items-center gap-3 bg-gradient-to-br from-indigo-600 to-fuchsia-600 p-6 text-center text-white">
              <p className="text-4xl">🎬</p>
              <p className="text-sm font-bold">الفيديو على {parsed?.label ?? "مصدر خارجي"}</p>
              {parsed?.watch && (
                <a
                  href={parsed.watch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-700"
                >
                  افتحي الفيديو
                </a>
              )}
            </div>
          )}
        </div>

        <div className="p-5">
          <h1 className="font-display text-xl leading-snug text-slate-900 md:text-2xl">{lesson.title}</h1>
          <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-bold text-indigo-700">{gradeLabel(lesson.grade)}</span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">{lesson.subject}</span>
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">{parsed?.label ?? "فيديو"}</span>
          </div>
          {lesson.description && <p className="mt-3 text-sm leading-relaxed text-slate-700">{lesson.description}</p>}
          <p className="mt-3 text-[11px] text-slate-400">الدرس من {lesson.authorName}</p>
          {parsed?.watch && (
            <a
              href={parsed.watch}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-[12px] font-bold text-indigo-700 underline"
            >
              مشاهدة على {parsed.label}
            </a>
          )}
        </div>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-bold text-slate-900">الأسئلة والتعليقات ({comments.length})</h2>

        <ul className="mt-3 space-y-2">
          {comments.length === 0 && <li className="text-sm text-slate-500">لا توجد تعليقات بعد.</li>}
          {comments.map((c) => (
            <li key={c.id} className="rounded-2xl bg-slate-50 p-3">
              <p className="text-[12px] font-bold text-slate-700">{c.authorName}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{c.text}</p>
            </li>
          ))}
        </ul>

        {signedIn ? (
          <div className="mt-4 space-y-2">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              className={inputClass}
              placeholder="اكتبي سؤالك أو ملاحظتك عن الدرس..."
            />
            <button
              type="button"
              onClick={send}
              disabled={busy || text.trim().length < 2}
              className="min-h-[48px] w-full rounded-2xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60"
            >
              {busy ? "جارٍ الإرسال..." : "إرسال التعليق"}
            </button>
          </div>
        ) : (
          <Link
            href={`/login?next=${encodeURIComponent(`/dashboard/videos/${lessonId}`)}`}
            className="mt-4 block rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-center text-sm font-bold text-indigo-800"
          >
            سجّلي الدخول للتعليق على الدرس
          </Link>
        )}
      </section>
    </div>
  );
}
