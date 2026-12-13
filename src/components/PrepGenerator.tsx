"use client";

import Link from "next/link";
import { useState } from "react";
import {
  DURATIONS,
  GRADE_PRESETS,
  GRADES,
  PREP_SUBJECTS,
  lessonToMarkdown,
  lessonToText,
  type LessonPlan,
} from "@/lib/prep";
import { PrepSheet } from "./PrepSheet";
import { Icon } from "./Icons";
import { useToast } from "./Toast";

type Result = { plan: LessonPlan; provider: "gemini" | "openai" | "offline"; warning?: string };

const SUBJECT_TO_LIBRARY: Record<string, string> = {
  "القرآن الكريم": "التربية الدينية",
  "التربية الإسلامية": "التربية الدينية",
  "اللغة العربية": "اللغة العربية",
  "الرياضيات": "الرياضيات",
  "العلوم": "العلوم",
  "الاجتماعيات": "الدراسات الاجتماعية",
  "اللغة الإنجليزية": "اللغة الإنجليزية",
  "المهارات الحياتية": "أنشطة التوكاتسو والمهارات",
  "التربية الفنية": "عام / جميع المواد",
};

function gradeGroupFor(picked: number[]) {
  if (picked.length === 0) return "";
  if (picked.every((i) => i <= 2)) return "الصفوف 1-3";
  if (picked.every((i) => i >= 3)) return "الصفوف 4-6";
  return "جميع الصفوف (متعدد المستويات)";
}

function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

export function PrepGenerator({ loggedIn, aiEnabled }: { loggedIn: boolean; aiEnabled: boolean }) {
  const toast = useToast();
  const [lesson, setLesson] = useState("");
  const [subject, setSubject] = useState("");
  const [picked, setPicked] = useState<number[]>([]);
  const [duration, setDuration] = useState(45);
  const [date, setDate] = useState(todayISO);
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const ready = lesson.trim().length >= 2 && subject.trim().length > 0 && picked.length > 0;

  const toggleGrade = (i: number) =>
    setPicked((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i].sort((a, b) => a - b)));

  async function generate() {
    if (!ready || busy) return;
    setBusy(true);
    setError(null);
    setSavedId(null);
    try {
      const res = await fetch("/api/prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lesson: lesson.trim(),
          subject: subject.trim(),
          grades: picked.map((i) => GRADES[i]),
          duration,
          date,
          notes: notes.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "تعذّر إعداد التحضير. حاولي مرة أخرى.");
        return;
      }
      setResult(data as Result);
      setTimeout(() => document.getElementById("prep-result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    } catch {
      setError("تعذّر الاتصال بالخادم. تحققي من الإنترنت وحاولي مجددًا.");
    } finally {
      setBusy(false);
    }
  }

  async function saveToLibrary() {
    if (!result) return;
    if (!loggedIn) {
      toast.error("سجّلي دخولك أولًا لحفظ التحضير في المكتبة.");
      return;
    }
    setSaving(true);
    try {
      const plan = result.plan;
      const res = await fetch("/api/resources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: "preparation",
          title: `تحضير: ${plan.lesson} — ${plan.grades.join("، ")}`.slice(0, 190),
          summary: `${plan.subject} · ${plan.duration} دقيقة · ${plan.grades.length} صفوف في حصة واحدة`,
          content: lessonToMarkdown(plan),
          level: "",
          subject: SUBJECT_TO_LIBRARY[plan.subject] ?? "",
          gradeGroup: gradeGroupFor(picked),
          tags: ["تحضير متعدد الصفوف", plan.subject, ...plan.grades].slice(0, 8),
          aiTool: result.provider === "gemini" ? "Gemini" : result.provider === "openai" ? "ChatGPT" : "",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error ?? "تعذّر الحفظ في المكتبة.");
        return;
      }
      setSavedId(data.item?.id ?? null);
      toast.success("تم حفظ التحضير في المكتبة");
    } catch {
      toast.error("تعذّر الحفظ. حاولي مرة أخرى.");
    } finally {
      setSaving(false);
    }
  }

  async function copy() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(lessonToText(result.plan));
      toast.success("تم نسخ التحضير");
    } catch {
      toast.error("تعذّر النسخ تلقائيًا.");
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <div className="no-print">
        <Link href="/dashboard/preparation" className="text-sm font-bold text-indigo-700 hover:underline">
          رجوع إلى قسم التحضير
        </Link>
        <h1 className="mt-2 font-display text-2xl text-slate-900 md:text-3xl">مولّد التحضير متعدد الصفوف</h1>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          درس واحد، وصفوف مختلفة في الحصة نفسها: أهداف لكل صف، أنشطة موزّعة بالوقت، وتقويم. اكتبي بياناتك ثم عدّلي الناتج كما يناسب فصلك.
        </p>
      </div>

      {!aiEnabled && (
        <div className="no-print rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
          <p className="font-bold">الذكاء الاصطناعي غير مفعّل بعد على المنصة.</p>
          <p className="mt-1">
            سيظهر لك قالب تحضير منظّم لتعبئته يدويًا، وليس خطة مولّدة. لتفعيل التوليد تُضاف أداة الذكاء الاصطناعي من إعدادات المنصة (GEMINI_API_KEY) — بدون أي تكلفة على المعلمات.
          </p>
        </div>
      )}

      <form
        className="no-print space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
        onSubmit={(e) => {
          e.preventDefault();
          generate();
        }}
      >
        <div>
          <label htmlFor="prep-lesson" className="mb-1.5 block text-sm font-bold text-slate-800">
            عنوان الدرس
          </label>
          <input
            id="prep-lesson"
            value={lesson}
            onChange={(e) => setLesson(e.target.value)}
            placeholder="مثال: الجمع مع الحمل، أجزاء النبات، سورة الفلق"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-indigo-400 focus:bg-white"
          />
        </div>

        <div>
          <p className="mb-1.5 text-sm font-bold text-slate-800">المادة</p>
          <div className="flex flex-wrap gap-2">
            {PREP_SUBJECTS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s)}
                className={`min-h-[40px] rounded-xl border px-3 py-2 text-[13px] font-semibold transition ${
                  subject === s ? "border-transparent bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="أو اكتبي المادة بنفسك"
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-indigo-400 focus:bg-white"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-slate-800">الصفوف في الحصة نفسها</p>
            {picked.length > 0 && (
              <button type="button" onClick={() => setPicked([])} className="text-xs font-semibold text-rose-600 hover:underline">
                إلغاء التحديد
              </button>
            )}
          </div>
          <div className="mb-2 flex flex-wrap gap-2">
            {GRADE_PRESETS.map((p) => {
              const active = picked.length === p.grades.length && p.grades.every((g) => picked.includes(g));
              return (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setPicked(p.grades)}
                  className={`min-h-[40px] rounded-xl border px-3 py-2 text-[13px] font-semibold transition ${
                    active ? "border-transparent bg-fuchsia-600 text-white" : "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-800 hover:bg-fuchsia-100"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {GRADES.map((g, i) => {
              const on = picked.includes(i);
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => toggleGrade(i)}
                  aria-pressed={on}
                  className={`flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border text-sm font-bold transition ${
                    on ? "border-transparent bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
                  }`}
                >
                  {on && <Icon name="check" className="h-4 w-4" />}
                  {g}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 text-sm font-bold text-slate-800">مدة الحصة</p>
            <div className="grid grid-cols-4 gap-2">
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDuration(d)}
                  className={`min-h-[44px] rounded-xl border text-sm font-bold transition ${
                    duration === d ? "border-transparent bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
                  }`}
                >
                  {d} د
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="prep-date" className="mb-1.5 block text-sm font-bold text-slate-800">
              تاريخ الحصة
            </label>
            <input
              id="prep-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-indigo-400 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="prep-notes" className="mb-1.5 block text-sm font-bold text-slate-800">
            ملاحظات إضافية <span className="font-normal text-slate-500">(اختياري)</span>
          </label>
          <textarea
            id="prep-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="مثال: الفصل مزدحم، لا توجد سبورة، أحتاج أنشطة بوسائل بسيطة…"
            className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base leading-relaxed outline-none focus:border-indigo-400 focus:bg-white"
          />
        </div>

        {error && <p className="rounded-2xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}

        <button
          type="submit"
          disabled={!ready || busy}
          className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 text-base font-extrabold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:opacity-40 disabled:shadow-none"
        >
          {busy ? "جارٍ إعداد التحضير…" : "إعداد التحضير"}
        </button>
        {!ready && <p className="text-center text-xs text-slate-500">اكتبي عنوان الدرس، واختاري المادة وصفًا واحدًا على الأقل.</p>}
        <p className="text-center text-[11px] leading-relaxed text-slate-400">
          لا تكتبي أسماء تلاميذ أو بيانات شخصية في الملاحظات.
        </p>
      </form>

      {result && (
        <section id="prep-result" className="space-y-3 scroll-mt-20">
          {result.warning && (
            <p className="no-print rounded-2xl border border-amber-300 bg-amber-50 p-3 text-sm leading-relaxed text-amber-900">{result.warning}</p>
          )}
          {result.provider !== "offline" && (
            <p className="no-print text-xs text-slate-500">
              أُعدّ بمساعدة الذكاء الاصطناعي ({result.provider === "gemini" ? "Gemini" : "ChatGPT"}) — راجعيه قبل التنفيذ.
            </p>
          )}

          <PrepSheet plan={result.plan} />

          <div className="no-print flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[48px] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              طباعة / حفظ PDF
            </button>
            <button
              type="button"
              onClick={saveToLibrary}
              disabled={saving || savedId !== null}
              className="min-h-[48px] rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
            >
              {saving ? (
                "جارٍ الحفظ…"
              ) : savedId ? (
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check" className="h-4 w-4" />
                  محفوظ في المكتبة
                </span>
              ) : (
                "احفظي في المكتبة"
              )}
            </button>
            <button
              type="button"
              onClick={copy}
              className="min-h-[48px] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              نسخ التحضير
            </button>
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setSavedId(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="min-h-[48px] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-1.5">
                <Icon name="reset" className="h-4 w-4" />
                تحضير جديد
              </span>
            </button>
          </div>

          {savedId !== null && (
            <div className="no-print space-y-1">
              <Link href={`/dashboard/preparation/${savedId}`} className="block text-sm font-bold text-indigo-700 hover:underline">
                افتحي التحضير المحفوظ في المكتبة
              </Link>
              <p className="text-[11px] leading-relaxed text-slate-500">
                يظهر التحضير لكِ في «محفوظاتي» فورًا، وللزميلات بعد اعتماد المسؤولة.
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
