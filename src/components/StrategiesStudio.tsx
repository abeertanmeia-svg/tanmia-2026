"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/Icons";
import { STRATEGY_GRADES, STRATEGY_SUBJECTS, type StrategyResult } from "@/lib/strategies";

const input =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";

export function StrategiesStudio() {
  const [grade, setGrade] = useState<string>(STRATEGY_GRADES[0]);
  const [subject, setSubject] = useState<string>(STRATEGY_SUBJECTS[0]);
  const [lesson, setLesson] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<StrategyResult | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!lesson.trim()) {
      setError("اكتبي عنوان الدرس أو موضوعه الأول.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/strategies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grade, subject, lesson }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.error ?? "حصلت مشكلة، جرّبي تاني.");
        setResult(null);
        return;
      }
      setResult(data as StrategyResult);
    } catch {
      setError("مفيش اتصال بالإنترنت دلوقتي. جرّبي تاني لما الشبكة ترجع.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="no-print space-y-4 rounded-3xl border border-indigo-200 bg-indigo-50/50 p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-bold text-slate-700">الصف</label>
            <select value={grade} onChange={(e) => setGrade(e.target.value)} className={input}>
              {STRATEGY_GRADES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-bold text-slate-700">المادة</label>
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className={input}>
              {STRATEGY_SUBJECTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">عنوان الدرس أو موضوعه</label>
          <input
            value={lesson}
            onChange={(e) => setLesson(e.target.value)}
            placeholder="مثال: الجمع بالحمل، حرف الميم، آداب الطعام"
            className={input}
            maxLength={200}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            <Icon name="sparkles" className="h-4 w-4" />
            {loading ? "بنجهّز الخطة…" : "جهّزي الاستراتيجية والأوراق"}
          </button>
          <span className="text-xs text-slate-500">الخطة تُعرض على الشاشة وتتطبع A4. مفيش أي بيانات طالبات.</span>
        </div>
        {error && (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-800">{error}</p>
        )}
      </form>

      {result && (
        <div className="space-y-5">
          <div className="no-print flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-slate-700">
              {result.ai ? "خطة مولّدة بالذكاء الاصطناعي" : "خطة جاهزة من قوالب المنصة"}
            </p>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              <Icon name="download" className="h-4 w-4" />
              اطبعي A4
            </button>
          </div>

          {result.note && (
            <p className="no-print rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">{result.note}</p>
          )}

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-extrabold text-slate-900">{result.title}</h2>
            <h3 className="mt-3 text-sm font-bold text-indigo-700">الاستراتيجية: {result.strategy.name}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{result.strategy.why}</p>
            <ol className="mt-2 list-decimal space-y-1 pr-5 text-sm leading-relaxed text-slate-700">
              {result.strategy.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
            <h3 className="text-base font-extrabold text-emerald-900">ورقة العمل — {result.worksheet.title}</h3>
            <p className="mt-1 text-sm text-slate-700">{result.worksheet.instructions}</p>
            <ol className="mt-3 space-y-3 pr-1 text-sm leading-loose text-slate-800">
              {result.worksheet.items.map((it, i) => (
                <li key={i} className="border-b border-dashed border-emerald-200 pb-2">
                  {it}
                  <span className="mt-2 block text-slate-300">{" ".repeat(10)}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
            <h3 className="text-base font-extrabold text-amber-900">أنشطة الحصة</h3>
            <ul className="mt-2 space-y-3 text-sm leading-relaxed text-slate-800">
              {result.activities.map((a, i) => (
                <li key={i}>
                  <b>{a.title}</b>
                  {a.minutes ? <span className="text-slate-500"> · {a.minutes}</span> : null}
                  <span className="block text-slate-700">{a.how}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-violet-200 bg-violet-50/40 p-5">
            <h3 className="text-base font-extrabold text-violet-900">ألعاب سريعة</h3>
            <ul className="mt-2 space-y-3 text-sm leading-relaxed text-slate-800">
              {result.games.map((g, i) => (
                <li key={i}>
                  <b>{g.title}</b>
                  <span className="block text-slate-700">{g.how}</span>
                  {g.materials ? <span className="block text-xs text-slate-500">الخامات: {g.materials}</span> : null}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
