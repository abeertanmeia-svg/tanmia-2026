"use client";

import { useMemo, useState } from "react";
import {
  HARAKAT,
  LETTERS,
  MUDUD,
  SENTENCE_LIST,
  SUKUN,
  TANWEEN,
  WORD_GROUPS,
  type MarkRow,
} from "@/lib/iqra";

const TABS = [
  { key: "letters", label: "🔤 الحروف" },
  { key: "marks", label: "✨ الحركات والمدود" },
  { key: "words", label: "📚 الكلمات" },
  { key: "sentences", label: "📖 الجمل" },
  { key: "sheet", label: "🖨️ أوراق عمل" },
] as const;

type TabKey = (typeof TABS)[number]["key"];
type SheetKind = "letters" | "marks" | "words" | "sentences";

const PRINT_CSS = `
@media print {
  @page { size: A4; margin: 12mm; }
  body * { visibility: hidden !important; }
  #iqra-print, #iqra-print * { visibility: visible !important; }
  #iqra-print { position: absolute; inset: 0; width: 100%; margin: 0; padding: 0; box-shadow: none !important; border: 0 !important; border-radius: 0 !important; background: #fff !important; }
  #iqra-print .sheet-row { break-inside: avoid; page-break-inside: avoid; }
  .iqra-noprint { display: none !important; }
}
`;

function MarkCard({ row }: { row: MarkRow }) {
  return (
    <div className="rounded-2xl border border-violet-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-bold text-slate-900">{row.name}</p>
        <span className="rounded-lg bg-violet-50 px-3 py-1 text-2xl font-bold text-violet-700">{row.symbol}</span>
      </div>
      <p className="mt-1 text-xs text-slate-500">{row.note}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {row.examples.map((e) => (
          <span key={e} className="rounded-lg bg-slate-50 px-3 py-1 text-lg font-bold text-slate-800">{e}</span>
        ))}
      </div>
    </div>
  );
}

export function IqraApp() {
  const [tab, setTab] = useState<TabKey>("letters");
  const [openLetter, setOpenLetter] = useState<string | null>(null);
  const [sheetKind, setSheetKind] = useState<SheetKind>("letters");
  const [picked, setPicked] = useState<string[]>(LETTERS.slice(0, 8).map((l) => l.letter));
  const [wordGroup, setWordGroup] = useState(WORD_GROUPS[0].key);
  const [wordCount, setWordCount] = useState(10);
  const [size, setSize] = useState(28);
  const [copies, setCopies] = useState(4);

  const pickedLetters = useMemo(
    () => LETTERS.filter((l) => picked.includes(l.letter)),
    [picked],
  );
  const group = WORD_GROUPS.find((g) => g.key === wordGroup) ?? WORD_GROUPS[0];
  const words = group.words.slice(0, wordCount);

  function toggle(letter: string) {
    setPicked((all) => (all.includes(letter) ? all.filter((x) => x !== letter) : [...all, letter]));
  }

  const sheetTitle =
    sheetKind === "letters"
      ? "تتبّع الحروف وكتابتها"
      : sheetKind === "marks"
        ? "الحركات والمدود والسكون والتنوين"
        : sheetKind === "words"
          ? `نسخ كلمات — ${group.label}`
          : "قراءة الجمل ونسخها";

  const sheetRows = sheetKind === "letters" ? pickedLetters.length : sheetKind === "marks" ? 6 : sheetKind === "words" ? words.length : SENTENCE_LIST.length;

  return (
    <div className="space-y-4">
      <style>{PRINT_CSS}</style>

      <div className="iqra-noprint flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-2xl px-4 py-3 text-base font-bold transition ${tab === t.key ? "bg-indigo-600 text-white shadow" : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "letters" && (
        <div className="space-y-4">
          <p className="rounded-2xl border border-indigo-100 bg-indigo-50 p-3 text-sm text-slate-700">
            ٢٨ حرفًا: اضغطي على الحرف لتشوفي شكله في أول الكلمة ووسطها وآخرها، مع أمثلة من الكلمات.
          </p>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
            {LETTERS.map((l) => (
              <button
                key={l.letter}
                onClick={() => setOpenLetter(openLetter === l.letter ? null : l.letter)}
                className={`rounded-2xl border p-3 text-center transition ${openLetter === l.letter ? "border-indigo-500 bg-indigo-50" : "border-amber-200 bg-amber-50 hover:border-amber-400"}`}
              >
                <span className="block text-4xl font-bold leading-none text-amber-900">{l.letter}</span>
                <span className="mt-1 block text-[11px] font-bold text-amber-800">{l.name}</span>
              </button>
            ))}
          </div>

          {openLetter && (() => {
            const l = LETTERS.find((x) => x.letter === openLetter);
            if (!l) return null;
            return (
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-amber-100 text-4xl font-bold text-amber-900">{l.letter}</span>
                  <div>
                    <p className="text-xl font-extrabold text-slate-900">حرف {l.name}</p>
                    <p className="text-xs text-slate-500">أشكاله في الكلمة</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    ["في أول الكلمة", l.forms.initial],
                    ["في وسط الكلمة", l.forms.medial],
                    ["في آخر الكلمة", l.forms.final],
                    ["منفردًا", l.forms.isolated],
                  ].map(([label, form]) => (
                    <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center">
                      <p className="text-3xl font-bold text-slate-900">{form}</p>
                      <p className="mt-1 text-[11px] text-slate-500">{label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm font-bold text-slate-700">أمثلة:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {l.examples.map((w) => (
                    <span key={w} className="rounded-xl bg-emerald-50 px-4 py-2 text-lg font-bold text-emerald-800">{w}</span>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {tab === "marks" && (
        <div className="space-y-4">
          <section>
            <h3 className="mb-2 text-lg font-bold text-slate-900">الحركات</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{HARAKAT.map((r) => <MarkCard key={r.name} row={r} />)}</div>
          </section>
          <section>
            <h3 className="mb-2 text-lg font-bold text-slate-900">المدود</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{MUDUD.map((r) => <MarkCard key={r.name} row={r} />)}</div>
          </section>
          <section>
            <h3 className="mb-2 text-lg font-bold text-slate-900">السكون والتنوين</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[...SUKUN, ...TANWEEN].map((r) => <MarkCard key={r.name} row={r} />)}
            </div>
          </section>
        </div>
      )}

      {tab === "words" && (
        <div className="space-y-4">
          <p className="rounded-2xl border border-emerald-100 bg-emerald-50 p-3 text-sm text-slate-700">
            المكتبة مربوطة بمكتبة «كلماتي» الموجودة في المنصة — نفس الكلمات المستخدمة في التدريبات.
          </p>
          {WORD_GROUPS.map((g) => (
            <section key={g.key} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold text-slate-900">{g.label}</h3>
                <span className="text-xs text-slate-500">{g.note}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.words.map((w) => (
                  <span key={g.key + w} className="rounded-xl bg-slate-50 px-4 py-2 text-xl font-bold text-slate-800">{w}</span>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === "sentences" && (
        <div className="space-y-3">
          <p className="rounded-2xl border border-sky-100 bg-sky-50 p-3 text-sm text-slate-700">جمل قصيرة للقراءة، من تدريب تحويل الجملة في «كلماتي».</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {SENTENCE_LIST.map((s) => (
              <div key={s.nominal} className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xl font-bold text-slate-900">{s.nominal}</p>
                <p className="mt-1 text-lg text-slate-700">{s.verbal}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "sheet" && (
        <div className="space-y-4">
          <div className="iqra-noprint space-y-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <p className="mb-2 text-sm font-bold text-slate-700">نوع الورقة</p>
              <div className="flex flex-wrap gap-2">
                {([
                  ["letters", "تتبّع حروف"],
                  ["marks", "الحركات والمدود"],
                  ["words", "نسخ كلمات"],
                  ["sentences", "قراءة جمل"],
                ] as [SheetKind, string][]).map(([k, label]) => (
                  <button
                    key={k}
                    onClick={() => setSheetKind(k)}
                    className={`rounded-xl px-4 py-2 text-sm font-bold ${sheetKind === k ? "bg-emerald-700 text-white" : "border border-slate-200 bg-white text-slate-700"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {sheetKind === "letters" && (
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-slate-700">اختاري الحروف ({picked.length})</p>
                  <button onClick={() => setPicked(LETTERS.map((l) => l.letter))} className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">الكل</button>
                  <button onClick={() => setPicked(LETTERS.slice(0, 8).map((l) => l.letter))} className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">أول ٨</button>
                  <button onClick={() => setPicked([])} className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">مسح</button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {LETTERS.map((l) => (
                    <button
                      key={l.letter}
                      onClick={() => toggle(l.letter)}
                      className={`h-11 w-11 rounded-xl border text-xl font-bold ${picked.includes(l.letter) ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-200 bg-white text-slate-700"}`}
                    >
                      {l.letter}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {sheetKind === "words" && (
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-sm font-bold text-slate-700">مجموعة الكلمات</span>
                  <select value={wordGroup} onChange={(e) => setWordGroup(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
                    {WORD_GROUPS.map((g) => <option key={g.key} value={g.key}>{g.label}</option>)}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-bold text-slate-700">عدد الكلمات</span>
                  <select value={wordCount} onChange={(e) => setWordCount(Number(e.target.value))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
                    {[8, 10, 12, 16, 20].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-sm font-bold text-slate-700">حجم الخط</span>
                <select value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
                  {[24, 28, 32, 40].map((n) => <option key={n} value={n}>{n} نقطة</option>)}
                </select>
              </label>
              {sheetKind === "letters" && (
                <label className="block">
                  <span className="mb-1 block text-sm font-bold text-slate-700">خانات التتبّع لكل حرف</span>
                  <select value={copies} onChange={(e) => setCopies(Number(e.target.value))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
                    {[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => window.print()} className="rounded-xl bg-indigo-600 px-5 py-3 text-base font-bold text-white hover:bg-indigo-700">🖨️ اطبعي الورقة (A4)</button>
              <span className="text-xs text-slate-500">{sheetRows} سطرًا · بدون أي بيانات تلاميذ · لا يُحفظ شيء على الجهاز</span>
            </div>
          </div>

          <div id="iqra-print" className="rounded-2xl border border-slate-300 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-800 pb-2">
              <p className="text-lg font-extrabold text-slate-900">أقرأ وأكتب — ورقة عمل</p>
              <p className="text-sm text-slate-600">{sheetTitle}</p>
            </div>
            <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-slate-700">
              <span>الاسم: ..................................</span>
              <span>التاريخ: ................</span>
            </div>

            <div className="mt-4 space-y-3">
              {sheetKind === "letters" && pickedLetters.map((l) => (
                <div key={l.letter} className="sheet-row flex flex-wrap items-center gap-2 border-b border-dashed border-slate-300 pb-2">
                  <span className="font-bold text-slate-900" style={{ fontSize: `${size}pt`, lineHeight: 1.3 }}>{l.letter}</span>
                  <span className="text-[10px] font-bold text-slate-400">{l.name}</span>
                  <span className="flex flex-1 flex-wrap gap-2">
                    {Array.from({ length: copies }).map((_, i) => (
                      <span key={i} className="flex-1 border-b border-dotted border-slate-400 text-center font-bold text-slate-300" style={{ fontSize: `${size}pt`, lineHeight: 1.4, minWidth: "42px" }}>{l.letter}</span>
                    ))}
                  </span>
                </div>
              ))}

              {sheetKind === "marks" && [...HARAKAT, ...MUDUD, ...SUKUN, ...TANWEEN].map((r) => (
                <div key={r.name} className="sheet-row border-b border-dashed border-slate-300 pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-slate-900" style={{ fontSize: `${size}pt`, lineHeight: 1.3 }}>{r.symbol}</span>
                    <span className="text-sm font-bold text-slate-600">{r.name} — {r.note}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-3 text-slate-400" style={{ fontSize: `${size * 0.6}pt` }}>
                    {r.examples.map((e) => <span key={e}>{e}</span>)}
                  </div>
                </div>
              ))}

              {sheetKind === "words" && words.map((w) => (
                <div key={w} className="sheet-row flex flex-wrap items-center gap-3 border-b border-dashed border-slate-300 pb-2">
                  <span className="font-bold text-slate-900" style={{ fontSize: `${size}pt`, lineHeight: 1.3 }}>{w}</span>
                  <span className="flex-1 border-b border-dotted border-slate-400" style={{ minHeight: `${size * 0.5}pt` }} />
                </div>
              ))}

              {sheetKind === "sentences" && SENTENCE_LIST.map((s) => (
                <div key={s.nominal} className="sheet-row border-b border-dashed border-slate-300 pb-2">
                  <p className="font-bold text-slate-900" style={{ fontSize: `${size * 0.7}pt`, lineHeight: 1.5 }}>{s.nominal}</p>
                  <p className="text-slate-600" style={{ fontSize: `${size * 0.55}pt` }}>{s.verbal}</p>
                  <div className="mt-1 border-b border-dotted border-slate-400" style={{ height: `${size * 0.5}pt` }} />
                </div>
              ))}

              {sheetRows === 0 && <p className="text-sm text-slate-500">اختاري حروفًا أولًا من فوق.</p>}
            </div>

            <p className="mt-5 border-t border-slate-200 pt-2 text-[11px] text-slate-500">معلمات تنمية ٢٠٢٦ — قسم القراءة والكتابة · ورقة عمل للطباعة فقط</p>
          </div>
        </div>
      )}
    </div>
  );
}
