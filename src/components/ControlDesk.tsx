"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CONTROL_GRADES,
  CONTROL_SUBJECTS,
  CONTROL_TERMS,
  EMPTY_CONTROL_DATA,
  examStats,
  formatExamDate,
  gradeLabel,
  markFor,
  type ControlData,
  type ControlExam,
} from "@/lib/control";
import { useToast } from "./Toast";

type Tab = "exams" | "marks" | "students" | "reports" | "settings";

const TABS: { key: Tab; label: string; icon: string }[] = [
  { key: "exams", label: "الاختبارات", icon: "📄" },
  { key: "marks", label: "الدرجات", icon: "✍️" },
  { key: "students", label: "التلاميذ", icon: "👧" },
  { key: "reports", label: "التقارير", icon: "📊" },
  { key: "settings", label: "بيانات المدرسة", icon: "🏫" },
];

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-indigo-400 focus:bg-white";

export function ControlDesk({ userName }: { userName: string }) {
  const toast = useToast();
  const [data, setData] = useState<ControlData>(EMPTY_CONTROL_DATA);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<Tab>("exams");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/control", { cache: "no-store" });
      if (res.status === 401) {
        window.location.href = "/login?next=%2Fdashboard%2Fadmin%2Fcontrol";
        return;
      }
      if (!res.ok) throw new Error("load");
      setData((await res.json()) as ControlData);
    } catch {
      toast.error("تعذّر تحميل بيانات الكنترول.");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  const post = useCallback(
    async (action: string, payload: Record<string, unknown> = {}) => {
      setBusy(true);
      try {
        const res = await fetch("/api/control", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, payload }),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) {
          toast.error(body.error ?? "تعذّر تنفيذ العملية.");
          return false;
        }
        setData(body as ControlData);
        return true;
      } catch {
        toast.error("تعذّر الاتصال بالخادم.");
        return false;
      } finally {
        setBusy(false);
      }
    },
    [toast],
  );

  return (
    <div className="animate-fade-up mx-auto w-full max-w-4xl space-y-5">
      <div className="no-print space-y-2">
        <h1 className="font-display text-2xl text-slate-900 md:text-3xl">كنترول الامتحانات</h1>
        <p className="text-sm leading-relaxed text-slate-600">
          نماذج الاختبارات، رصد الدرجات، والتقارير — في مكان واحد بدل الشيتات والملفات المتفرقة.
        </p>
        <p className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-[13px] leading-relaxed text-emerald-900">
          🔒 أسماء التلاميذ ودرجاتهم تظهر لكِ فقط ({userName}). لا تُنشر في المنصة ولا تظهر في البحث ولا تُرسل لأي أداة ذكاء اصطناعي.
        </p>
      </div>

      {loading ? (
        <div className="h-40 animate-pulse rounded-3xl border border-slate-200 bg-white" />
      ) : (
        <>
          <StatusCard data={data} busy={busy} onToggle={() => post("control.toggle")} />

          <div className="no-print -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition ${
                  tab === t.key ? "border-transparent bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
                }`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {tab === "exams" && <ExamsPanel data={data} busy={busy} post={post} />}
          {tab === "marks" && <MarksPanel data={data} busy={busy} post={post} goStudents={() => setTab("students")} />}
          {tab === "students" && <StudentsPanel data={data} busy={busy} post={post} />}
          {tab === "reports" && <ReportsPanel data={data} />}
          {tab === "settings" && <SettingsPanel data={data} busy={busy} post={post} />}
        </>
      )}
    </div>
  );
}

function StatusCard({ data, busy, onToggle }: { data: ControlData; busy: boolean; onToggle: () => void }) {
  const open = data.settings.open;
  return (
    <section className={`no-print overflow-hidden rounded-3xl p-5 text-white shadow-lg ${open ? "bg-emerald-700" : "bg-slate-700"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold tracking-widest text-white/60">{data.settings.schoolName || "كنترول التعليم المجتمعي"}</p>
          <p className="mt-1 font-display text-xl">{open ? "الكنترول مفتوح" : "الكنترول مغلق"}</p>
          <p className="mt-1 text-xs leading-relaxed text-white/80">
            {open ? "يمكنك إدخال الدرجات وتعديلها الآن." : "الرصد متوقف — لن تُقبل أي درجة جديدة حتى تفتحيه."}
          </p>
        </div>
        <button
          type="button"
          onClick={onToggle}
          disabled={busy}
          className={`min-h-[48px] rounded-2xl px-5 py-3 text-sm font-extrabold transition disabled:opacity-60 ${
            open ? "bg-white text-slate-800 hover:bg-slate-100" : "bg-amber-400 text-slate-900 hover:bg-amber-300"
          }`}
        >
          {open ? "🔒 أغلق الرصد" : "🔓 افتح الرصد"}
        </button>
      </div>
    </section>
  );
}

function ExamsPanel({
  data,
  busy,
  post,
}: {
  data: ControlData;
  busy: boolean;
  post: (action: string, payload?: Record<string, unknown>) => Promise<boolean>;
}) {
  const [form, setForm] = useState<{ id?: number; name: string; subject: string; grade: number; maxScore: number; date: string; term: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<ControlExam | null>(null);

  const save = async () => {
    if (!form) return;
    const ok = await post(form.id ? "exam.update" : "exam.add", { ...form, id: form.id });
    if (ok) setForm(null);
  };

  return (
    <section className="space-y-4">
      {!form && (
        <button
          type="button"
          onClick={() => setForm({ name: "", subject: CONTROL_SUBJECTS[0], grade: 1, maxScore: 100, date: new Date().toISOString().slice(0, 10), term: data.settings.term })}
          className="min-h-[48px] w-full rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
        >
          + اختبار جديد
        </button>
      )}

      {form && (
        <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5">
          <p className="font-bold text-slate-900">{form.id ? "تعديل الاختبار" : "اختبار جديد"}</p>
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">اسم الاختبار</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="مثال: اختبار شهر أكتوبر" className={inputClass} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">المادة</label>
              <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={inputClass}>
                {CONTROL_SUBJECTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">الصف</label>
              <select value={form.grade} onChange={(e) => setForm({ ...form, grade: Number(e.target.value) })} className={inputClass}>
                {CONTROL_GRADES.map((g) => (
                  <option key={g.value} value={g.value}>{g.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">الدرجة العظمى</label>
              <input type="number" min={1} max={1000} value={form.maxScore} onChange={(e) => setForm({ ...form, maxScore: Number(e.target.value) })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">تاريخ الاختبار</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputClass} />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">الفصل الدراسي</label>
            <select value={form.term} onChange={(e) => setForm({ ...form, term: e.target.value })} className={inputClass}>
              {CONTROL_TERMS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={save} disabled={busy || form.name.trim().length < 2} className="min-h-[48px] flex-1 rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white disabled:opacity-40">
              {busy ? "جارٍ الحفظ…" : "حفظ الاختبار"}
            </button>
            <button type="button" onClick={() => setForm(null)} className="min-h-[48px] rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700">
              إلغاء
            </button>
          </div>
        </div>
      )}

      {data.exams.length === 0 ? (
        <EmptyCard text="لا توجد اختبارات بعد. أضيفي أول اختبار لتسجيل الدرجات عليه." />
      ) : (
        <ul className="space-y-2">
          {data.exams.map((e) => (
            <li key={e.id} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-bold text-slate-900">{e.name}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[11px] text-slate-500">
                    <span>{gradeLabel(e.grade)}</span>
                    <span>·</span>
                    <span>{e.subject}</span>
                    <span>·</span>
                    <span>من {e.maxScore}</span>
                    <span>·</span>
                    <span>{formatExamDate(e.examDate)}</span>
                  </p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setForm({ id: e.id, name: e.name, subject: e.subject, grade: e.grade, maxScore: e.maxScore, date: e.examDate, term: e.term })}
                    className="min-h-[40px] rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-700"
                  >
                    تعديل
                  </button>
                  <button type="button" onClick={() => setConfirmDelete(e)} className="min-h-[40px] rounded-xl border border-rose-200 px-3 text-xs font-bold text-rose-700">
                    حذف
                  </button>
                </div>
              </div>
              {confirmDelete?.id === e.id && (
                <div className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-800">
                  حذف «{e.name}» يمسح كل درجاته. متأكدة؟
                  <div className="mt-2 flex gap-2">
                    <button type="button" onClick={() => setConfirmDelete(null)} className="rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold">إلغاء</button>
                    <button
                      type="button"
                      onClick={async () => {
                        await post("exam.delete", { id: e.id });
                        setConfirmDelete(null);
                      }}
                      className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white"
                    >
                      نعم، احذفي
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function StudentsPanel({
  data,
  busy,
  post,
}: {
  data: ControlData;
  busy: boolean;
  post: (action: string, payload?: Record<string, unknown>) => Promise<boolean>;
}) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState(1);
  const [editing, setEditing] = useState<{ id: number; name: string; grade: number } | null>(null);

  const add = async () => {
    if (name.trim().length < 2) return;
    const ok = await post("student.add", { name, grade });
    if (ok) setName("");
  };

  const byGrade = useMemo(() => {
    const map = new Map<number, typeof data.students>();
    for (const s of data.students) {
      const list = map.get(s.grade) ?? [];
      list.push(s);
      map.set(s.grade, list);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [data.students]);

  return (
    <section className="space-y-4">
      <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5">
        <p className="font-bold text-slate-900">إضافة تلميذ</p>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="اسم التلميذ" className={inputClass} />
          <select value={grade} onChange={(e) => setGrade(Number(e.target.value))} className={`${inputClass} sm:w-40`}>
            {CONTROL_GRADES.map((g) => (
              <option key={g.value} value={g.value}>{g.label}</option>
            ))}
          </select>
        </div>
        <button type="button" onClick={add} disabled={busy || name.trim().length < 2} className="min-h-[48px] w-full rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white disabled:opacity-40">
          + أضيفي التلميذ
        </button>
        <p className="text-[11px] leading-relaxed text-slate-500">اكتبي الأسماء كما تحبين ترتيبها في كشوفك. لا تُنشر هذه الأسماء في أي مكان.</p>
      </div>

      {data.students.length === 0 ? (
        <EmptyCard text="لا يوجد تلاميذ بعد. أضيفي تلاميذ كل صف مرة واحدة، وستجدينهم جاهزين في شاشة الدرجات." />
      ) : (
        byGrade.map(([g, list]) => (
          <div key={g} className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="mb-2 text-sm font-bold text-slate-800">
              {gradeLabel(g)} <span className="text-xs font-normal text-slate-400">({list.length})</span>
            </p>
            <ul className="divide-y divide-slate-100">
              {list.map((s) => (
                <li key={s.id} className="flex items-center gap-2 py-2">
                  {editing?.id === s.id ? (
                    <>
                      <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm" />
                      <select value={editing.grade} onChange={(e) => setEditing({ ...editing, grade: Number(e.target.value) })} className="rounded-xl border border-slate-200 px-2 py-2 text-sm">
                        {CONTROL_GRADES.map((x) => (
                          <option key={x.value} value={x.value}>{x.label}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={async () => {
                          const ok = await post("student.update", editing);
                          if (ok) setEditing(null);
                        }}
                        className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white"
                      >
                        حفظ
                      </button>
                      <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600">
                        إلغاء
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="min-w-0 flex-1 truncate text-sm text-slate-800">{s.name}</span>
                      <button type="button" onClick={() => setEditing({ id: s.id, name: s.name, grade: s.grade })} className="rounded-lg px-2 py-1 text-xs font-bold text-slate-500 hover:bg-slate-100">
                        تعديل
                      </button>
                      <button
                        type="button"
                        onClick={() => post("student.delete", { id: s.id })}
                        className="rounded-lg px-2 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50"
                      >
                        حذف
                      </button>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </section>
  );
}

function MarksPanel({
  data,
  busy,
  post,
  goStudents,
}: {
  data: ControlData;
  busy: boolean;
  post: (action: string, payload?: Record<string, unknown>) => Promise<boolean>;
  goStudents: () => void;
}) {
  const [examId, setExamId] = useState<number | null>(data.exams[0]?.id ?? null);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [savedTick, setSavedTick] = useState(0);

  useEffect(() => {
    if (examId && !data.exams.some((e) => e.id === examId)) setExamId(data.exams[0]?.id ?? null);
  }, [data.exams, examId]);

  const exam = data.exams.find((e) => e.id === examId) ?? null;
  const students = exam ? data.students.filter((s) => s.grade === exam.grade) : [];
  const filled = exam ? students.filter((s) => markFor(data.marks, exam.id, s.id) !== null).length : 0;

  if (!data.exams.length) {
    return <EmptyCard text="أضيفي اختبارًا أولًا من تبويب «الاختبارات» لتسجيل الدرجات." />;
  }

  return (
    <section className="space-y-4">
      <div className="rounded-3xl border border-slate-200 bg-white p-5">
        <label className="mb-1 block text-sm font-semibold text-slate-700">الاختبار</label>
        <select value={examId ?? ""} onChange={(e) => setExamId(Number(e.target.value))} className={inputClass}>
          {data.exams.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name} — {gradeLabel(e.grade)} — {e.subject}
            </option>
          ))}
        </select>
        {exam && (
          <p className="mt-2 text-[11px] text-slate-500">
            الدرجة العظمى {exam.maxScore} · سُجّلت {filled} من {students.length}
            {savedTick > 0 && <span className="text-emerald-600"> · محفوظ ✓</span>}
          </p>
        )}
        {!data.settings.open && (
          <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
            الرصد مغلق. افتحيه من البطاقة العلوية قبل إدخال أي درجة.
          </p>
        )}
      </div>

      {students.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm font-bold text-slate-800">لا يوجد تلاميذ في {exam ? gradeLabel(exam.grade) : "هذا الصف"}</p>
          <p className="mt-1 text-xs text-slate-500">أضيفي أسماء تلاميذ الصف مرة واحدة، ثم ارجعي هنا للرصد.</p>
          <button type="button" onClick={goStudents} className="mt-4 min-h-[44px] rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white">
            أضيفي تلاميذ
          </button>
        </div>
      ) : (
        <ul className="space-y-2">
          {students.map((s, i) => {
            const key = `${exam!.id}:${s.id}`;
            const saved = markFor(data.marks, exam!.id, s.id);
            const value = draft[key] ?? (saved === null ? "" : String(saved));
            return (
              <li key={s.id} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
                <span className="w-7 shrink-0 text-center text-xs font-bold text-slate-400">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800">{s.name}</span>
                <input
                  inputMode="numeric"
                  value={value}
                  disabled={!data.settings.open || busy}
                  onChange={(e) => setDraft({ ...draft, [key]: e.target.value.replace(/[^\d]/g, "") })}
                  onBlur={async () => {
                    const raw = draft[key];
                    if (raw === undefined || raw === "") return;
                    const ok = await post("mark.set", { examId: exam!.id, studentId: s.id, score: Number(raw) });
                    if (ok) {
                      setSavedTick(Date.now());
                      setDraft((d) => {
                        const next = { ...d };
                        delete next[key];
                        return next;
                      });
                    }
                  }}
                  placeholder="—"
                  className="w-20 rounded-xl border border-slate-200 bg-slate-50 px-2 py-2.5 text-center text-base font-bold outline-none focus:border-indigo-400 focus:bg-white disabled:opacity-50"
                />
                <span className="w-10 shrink-0 text-[11px] text-slate-400">/ {exam!.maxScore}</span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function ReportsPanel({ data }: { data: ControlData }) {
  const [examId, setExamId] = useState<number | null>(data.exams[0]?.id ?? null);
  const exam = data.exams.find((e) => e.id === examId) ?? null;
  const students = exam ? data.students.filter((s) => s.grade === exam.grade) : [];
  const marks = exam ? data.marks.filter((m) => m.examId === exam.id) : [];
  const stats = exam ? examStats(marks, exam.maxScore) : null;

  if (!data.exams.length) return <EmptyCard text="لا توجد اختبارات لعرض تقريرها بعد." />;

  return (
    <section className="space-y-4">
      <div className="no-print rounded-3xl border border-slate-200 bg-white p-5">
        <label className="mb-1 block text-sm font-semibold text-slate-700">الاختبار</label>
        <select value={examId ?? ""} onChange={(e) => setExamId(Number(e.target.value))} className={inputClass}>
          {data.exams.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name} — {gradeLabel(e.grade)} — {e.subject}
            </option>
          ))}
        </select>
        <button type="button" onClick={() => window.print()} className="mt-3 min-h-[48px] w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">
          🖨️ طباعة التقرير / حفظ PDF
        </button>
      </div>

      {exam && stats && (
        <article className="rounded-3xl border border-slate-200 bg-white p-5 md:p-7">
          <header className="border-b border-slate-200 pb-3">
            <p className="text-[11px] font-bold text-indigo-600">{data.settings.schoolName || "مدرسة التعليم المجتمعي"}</p>
            <h2 className="mt-1 font-display text-xl text-slate-900">تقرير اختبار: {exam.name}</h2>
            <p className="mt-1 text-xs text-slate-500">
              {gradeLabel(exam.grade)} · {exam.subject} · {formatExamDate(exam.examDate)} · {exam.term} · الدرجة العظمى {exam.maxScore}
            </p>
          </header>

          <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-5">
            <Stat label="عدد المسجّلين" value={String(stats.count)} />
            <Stat label="المتوسط" value={String(stats.average)} />
            <Stat label="نسبة النجاح" value={`${stats.passRate}%`} />
            <Stat label="أعلى درجة" value={String(stats.highest)} />
            <Stat label="أقل درجة" value={String(stats.lowest)} />
          </div>

          {students.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">لا يوجد تلاميذ في هذا الصف.</p>
          ) : (
            <div className="mt-4">
              <ul className="space-y-1.5 md:hidden">
                {students.map((s, i) => {
                  const score = markFor(data.marks, exam.id, s.id);
                  return (
                    <li key={s.id} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-2.5 text-sm">
                      <span className="min-w-0 truncate">
                        <span className="text-slate-400">{i + 1}. </span>
                        {s.name}
                      </span>
                      <span className="shrink-0 font-bold text-slate-900">
                        {score === null ? "—" : `${score} / ${exam.maxScore}`}
                        {score !== null && (
                          <span className={`ms-2 rounded-md px-1.5 py-0.5 text-[10px] ${score >= exam.maxScore * 0.5 ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                            {score >= exam.maxScore * 0.5 ? "ناجح" : "يحتاج دعماً"}
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <table className="hidden w-full border-collapse text-sm md:table">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="border border-slate-200 p-2 text-right">#</th>
                    <th className="border border-slate-200 p-2 text-right">اسم التلميذ</th>
                    <th className="border border-slate-200 p-2 text-right">الدرجة</th>
                    <th className="border border-slate-200 p-2 text-right">النسبة</th>
                    <th className="border border-slate-200 p-2 text-right">الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, i) => {
                    const score = markFor(data.marks, exam.id, s.id);
                    const pct = score === null ? null : Math.round((score / exam.maxScore) * 100);
                    return (
                      <tr key={s.id}>
                        <td className="border border-slate-200 p-2">{i + 1}</td>
                        <td className="border border-slate-200 p-2">{s.name}</td>
                        <td className="border border-slate-200 p-2 font-bold">{score === null ? "—" : `${score} / ${exam.maxScore}`}</td>
                        <td className="border border-slate-200 p-2">{pct === null ? "—" : `${pct}%`}</td>
                        <td className="border border-slate-200 p-2">{score === null ? "لم يُرصد" : score >= exam.maxScore * 0.5 ? "ناجح" : "يحتاج دعماً"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <footer className="mt-5 border-t border-slate-200 pt-3 text-[11px] text-slate-400">
            هذا التقرير خاص بحساب المعلمة ولا يُنشر في المنصة.
          </footer>
        </article>
      )}
    </section>
  );
}

function SettingsPanel({
  data,
  busy,
  post,
}: {
  data: ControlData;
  busy: boolean;
  post: (action: string, payload?: Record<string, unknown>) => Promise<boolean>;
}) {
  const [form, setForm] = useState({ ...data.settings });

  useEffect(() => {
    setForm({ ...data.settings });
  }, [data.settings]);

  return (
    <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5">
      <p className="font-bold text-slate-900">بيانات المدرسة</p>
      <p className="text-xs text-slate-500">تظهر في رأس كل تقرير تطبعينه.</p>
      <div>
        <label className="mb-1 block text-sm font-semibold text-slate-700">اسم المدرسة</label>
        <input value={form.schoolName} onChange={(e) => setForm({ ...form, schoolName: e.target.value })} placeholder="مدرسة … للتعليم المجتمعي" className={inputClass} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">العام الدراسي</label>
          <input value={form.academicYear} onChange={(e) => setForm({ ...form, academicYear: e.target.value })} placeholder="2026 / 2027" className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">الفصل الدراسي</label>
          <select value={form.term} onChange={(e) => setForm({ ...form, term: e.target.value })} className={inputClass}>
            {CONTROL_TERMS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <button
        type="button"
        onClick={() => post("settings.save", { ...form })}
        disabled={busy}
        className="min-h-[48px] w-full rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white disabled:opacity-50"
      >
        {busy ? "جارٍ الحفظ…" : "حفظ البيانات"}
      </button>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <p className="text-[11px] font-semibold text-slate-500">{label}</p>
      <p className="mt-1 text-lg font-extrabold text-slate-900">{value}</p>
    </div>
  );
}

function EmptyCard({ text }: { text: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">{text}</div>
  );
}
