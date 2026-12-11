"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { parseVideo, VIDEO_GRADES, VIDEO_SUBJECTS, gradeLabel, type VideoLesson } from "@/lib/videos";
import { useToast } from "./Toast";

type Data = {
  lessons: VideoLesson[];
  mine: VideoLesson[];
  pending: VideoLesson[];
  isAdmin: boolean;
  signedIn: boolean;
};

const EMPTY: Data = { lessons: [], mine: [], pending: [], isAdmin: false, signedIn: false };

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-indigo-400 focus:bg-white";

export function VideoLibrary({ signedIn }: { signedIn: boolean }) {
  const toast = useToast();
  const [data, setData] = useState<Data>({ ...EMPTY, signedIn });
  const [loading, setLoading] = useState(true);
  const [grade, setGrade] = useState(0);
  const [subject, setSubject] = useState("الكل");
  const [q, setQ] = useState("");
  const [formOpen, setFormOpen] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/videos", { cache: "no-store" });
      const json = await res.json();
      setData({
        lessons: json.lessons ?? [],
        mine: json.mine ?? [],
        pending: json.pending ?? [],
        isAdmin: Boolean(json.isAdmin),
        signedIn: Boolean(json.signedIn),
      });
    } catch {
      toast.error("تعذر تحميل الدروس. جرّبي تحديث الصفحة.");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    void load();
  }, [load]);

  const shown = useMemo(() => {
    const term = q.trim();
    return data.lessons.filter((l) => {
      if (grade && l.grade !== grade) return false;
      if (subject !== "الكل" && l.subject !== subject) return false;
      if (term && !`${l.title} ${l.description} ${l.authorName}`.includes(term)) return false;
      return true;
    });
  }, [data.lessons, grade, subject, q]);

  async function review(id: number, approve: boolean) {
    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "lesson.review", payload: { id, approve } }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "تعذر التنفيذ");
      toast.success(approve ? "تم اعتماد الدرس ونشره" : "تم رفض الدرس");
      await load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "تعذر التنفيذ");
    }
  }

  return (
    <div className="animate-fade-up mx-auto w-full max-w-5xl space-y-5">
      <div className="space-y-2">
        <h1 className="font-display text-2xl text-slate-900 md:text-3xl">فصلنا — دروس المنهج بالفيديو</h1>
        <p className="text-sm leading-relaxed text-slate-600">
          المعلمة تختار الصف والمادة وتتفرج على فيديو الدرس وتكتب أسئلتها في التعليقات. الفيديو بيلعّب من مصدره
          (يوتيوب، فيسبوك، درايف) — مفيش رفع فيديوهات على المنصة.
        </p>
        <p className="rounded-2xl border border-indigo-200 bg-indigo-50 p-3 text-[13px] leading-relaxed text-indigo-900">
          🎬 أي درس تضيفه معلمة يظهر للمعلمات بعد موافقة المسؤولة. الإضافة والتعليق يحتاجان حساب معلمة.
        </p>
      </div>

      {formOpen ? (
        <LessonForm
          onClose={() => setFormOpen(false)}
          onSaved={async (status) => {
            setFormOpen(false);
            toast.success(status === "approved" ? "تم نشر الدرس" : "تم إرسال الدرس للمراجعة");
            await load();
          }}
        />
      ) : (
        <div className="no-print">
          {data.signedIn ? (
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="min-h-[52px] w-full rounded-2xl bg-indigo-600 px-5 py-3 text-base font-bold text-white shadow-sm transition hover:bg-indigo-700"
            >
              + أضيفي درسًا بالفيديو
            </button>
          ) : (
            <Link
              href="/login?next=/dashboard/videos"
              className="block min-h-[52px] w-full rounded-2xl bg-indigo-600 px-5 py-3 text-center text-base font-bold text-white shadow-sm"
            >
              سجّلي الدخول لإضافة درس أو تعليق
            </Link>
          )}
        </div>
      )}

      {data.isAdmin && data.pending.length > 0 && (
        <section className="rounded-3xl border border-amber-200 bg-amber-50 p-4">
          <h2 className="text-sm font-bold text-amber-900">طلبات بانتظار موافقتك ({data.pending.length})</h2>
          <ul className="mt-3 space-y-2">
            {data.pending.map((l) => (
              <li key={l.id} className="rounded-2xl border border-amber-200 bg-white p-3">
                <p className="text-sm font-bold text-slate-900">{l.title}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {gradeLabel(l.grade)} · {l.subject} · من {l.authorName}
                </p>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => review(l.id, true)}
                    className="min-h-[44px] flex-1 rounded-xl bg-emerald-600 px-3 text-sm font-bold text-white"
                  >
                    اعتماد ونشر
                  </button>
                  <button
                    type="button"
                    onClick={() => review(l.id, false)}
                    className="min-h-[44px] rounded-xl border border-rose-200 bg-white px-4 text-sm font-bold text-rose-700"
                  >
                    رفض
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {data.mine.length > 0 && (
        <section className="rounded-3xl border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-bold text-slate-900">دروسك بانتظار الموافقة ({data.mine.length})</h2>
          <ul className="mt-2 space-y-1.5">
            {data.mine.map((l) => (
              <li key={l.id} className="flex items-center justify-between gap-2 text-sm">
                <span className="min-w-0 truncate text-slate-700">{l.title}</span>
                <span className="shrink-0 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700">
                  بانتظار المراجعة
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="no-print space-y-3">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <Chip active={grade === 0} onClick={() => setGrade(0)}>
            كل الصفوف
          </Chip>
          {VIDEO_GRADES.map((g) => (
            <Chip key={g.value} active={grade === g.value} onClick={() => setGrade(g.value)}>
              {g.label}
            </Chip>
          ))}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <select value={subject} onChange={(e) => setSubject(e.target.value)} className={inputClass}>
            <option value="الكل">كل المواد</option>
            {VIDEO_SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحثي بعنوان الدرس..."
            className={inputClass}
          />
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-56 animate-pulse rounded-3xl bg-slate-100" />
          ))}
        </div>
      ) : shown.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          لا توجد دروس بعد{data.lessons.length === 0 ? " — أضيفي أول درس لتبدأ القناة" : " تطابق هذا البحث"}.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((l) => {
            const parsed = parseVideo(l.videoUrl);
            return (
              <Link
                key={l.id}
                href={`/dashboard/videos/${l.id}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-indigo-300"
              >
                <div className="relative aspect-video w-full bg-slate-900">
                  {parsed?.thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={parsed.thumb} alt="" className="h-full w-full object-cover opacity-90" />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-4xl">
                      ▶️
                    </div>
                  )}
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-white/90 text-lg shadow">▶</span>
                  </span>
                  <span className="absolute bottom-2 start-2 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">
                    {parsed?.label ?? "فيديو"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-base font-bold leading-snug text-slate-900 group-hover:text-indigo-700">{l.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-bold text-indigo-700">{gradeLabel(l.grade)}</span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">{l.subject}</span>
                    {l.comments > 0 && (
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                        💬 {l.comments}
                      </span>
                    )}
                  </div>
                  {l.description && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{l.description}</p>}
                  <p className="mt-auto pt-3 text-[11px] text-slate-400">من {l.authorName}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition ${
        active ? "border-transparent bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
      }`}
    >
      {children}
    </button>
  );
}

function LessonForm({ onClose, onSaved }: { onClose: () => void; onSaved: (status: string) => void }) {
  const toast = useToast();
  const [title, setTitle] = useState("");
  const [grade, setGrade] = useState(1);
  const [subject, setSubject] = useState(VIDEO_SUBJECTS[0]);
  const [videoUrl, setVideoUrl] = useState("");
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);

  const parsed = parseVideo(videoUrl);

  async function save() {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "lesson.add",
          payload: { title, grade, subject, videoUrl, description },
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "تعذر إضافة الدرس");
      onSaved(json.lesson?.status ?? "pending");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "تعذر إضافة الدرس");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-display text-lg text-slate-900">درس جديد</h2>
        <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600">
          إلغاء
        </button>
      </div>

      <div className="mt-4 space-y-3">
        <label className="block">
          <span className="text-xs font-bold text-slate-600">عنوان الدرس</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} placeholder="مثال: الجمع مع الحمل" />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-bold text-slate-600">الصف</span>
            <select value={grade} onChange={(e) => setGrade(Number(e.target.value))} className={inputClass}>
              {VIDEO_GRADES.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-bold text-slate-600">المادة</span>
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className={inputClass}>
              {VIDEO_SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block">
          <span className="text-xs font-bold text-slate-600">رابط الفيديو</span>
          <input
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className={inputClass}
            placeholder="https://youtu.be/..."
            inputMode="url"
            dir="ltr"
          />
          <span className="mt-1 block text-[11px] text-slate-500">
            يوتيوب، فيسبوك، درايف، فيميو، أو رابط ملف فيديو مباشر. الفيديو يبقى على مصدره.
          </span>
          {parsed && (
            <span className="mt-1 inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
              ✓ {parsed.label}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-slate-600">وصف قصير (اختياري)</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className={inputClass}
            placeholder="عن إيه الدرس؟ وأي ملاحظة للمعلمات؟"
          />
        </label>

        <button
          type="button"
          onClick={save}
          disabled={busy}
          className="min-h-[52px] w-full rounded-2xl bg-indigo-600 px-5 py-3 text-base font-bold text-white disabled:opacity-60"
        >
          {busy ? "جارٍ الإرسال..." : "إرسال الدرس للمراجعة"}
        </button>
      </div>
    </section>
  );
}
