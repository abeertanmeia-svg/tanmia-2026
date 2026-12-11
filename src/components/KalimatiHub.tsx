"use client";

import { useMemo, useState } from "react";
import {
  CLASSIFY_TYPES,
  CLASSIFY_WORDS,
  NUMBER_FORMS,
  OPPOSITE_PAIRS,
  SEGMENT_WORDS,
  SENTENCES,
  WORD_MAPS,
  WORD_NETS,
  pickOne,
  shuffle,
  stripDiacritics,
} from "@/lib/kalimati";

type Key = "segment" | "opposites" | "classify" | "sentence" | "map" | "network" | "number";

const ACTIVITIES: { key: Key; title: string; desc: string; icon: string; tint: string }[] = [
  { key: "segment", title: "تقطيع الكلمات", desc: "قسّمي الكلمة إلى مقاطعها الصحيحة بالضغط عليها بالترتيب.", icon: "✂️", tint: "bg-emerald-50 text-emerald-800" },
  { key: "opposites", title: "المضاد", desc: "اكتشفي الكلمة التي تحمل معنى عكس الكلمة المعروضة.", icon: "↔️", tint: "bg-orange-50 text-orange-800" },
  { key: "classify", title: "اسم وفعل وحرف", desc: "صنّفي الكلمة: هل هي اسم أم فعل أم حرف؟", icon: "🏷️", tint: "bg-indigo-50 text-indigo-800" },
  { key: "sentence", title: "من الاسمية إلى الفعلية", desc: "حوّلي الجملة الاسمية إلى جملة فعلية صحيحة الترتيب.", icon: "🔁", tint: "bg-teal-50 text-teal-800" },
  { key: "map", title: "خريطة الكلمة", desc: "استكشفي الكلمة: جذرها، معانيها، مرادفاتها، جمعها ومشتقاتها.", icon: "🗺️", tint: "bg-purple-50 text-purple-800" },
  { key: "network", title: "شبكة الكلمة", desc: "اجمعي كل الكلمات التي تنتمي إلى الجذر نفسه.", icon: "🕸️", tint: "bg-sky-50 text-sky-800" },
  { key: "number", title: "المفرد والمثنى والجمع", desc: "حوّلي الكلمة إلى المثنى والجمع.", icon: "🧮", tint: "bg-amber-50 text-amber-800" },
];

export function KalimatiHub() {
  const [active, setActive] = useState<Key | null>(null);
  const [score, setScore] = useState({ right: 0, wrong: 0 });

  const bump = (ok: boolean) => setScore((s) => ({ right: s.right + (ok ? 1 : 0), wrong: s.wrong + (ok ? 0 : 1) }));

  return (
    <div className="animate-fade-up mx-auto w-full max-w-4xl space-y-5">
      <div className="space-y-2">
        <h1 className="font-display text-2xl text-slate-900 md:text-3xl">كلماتي — تدريبات اللغة العربية</h1>
        <p className="text-sm leading-relaxed text-slate-600">
          سبع تدريبات قصيرة على المفردات والتراكيب: تقطيع الكلمات، المضاد، اسم وفعل وحرف، تحويل الجملة، خريطة الكلمة
          وشبكتها، والمفرد والمثنى والجمع. كل تدريب يعمل على الموبايل بالضغط فقط، ومن غير أي بيانات تلاميذ.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3 text-sm">
        <span className="font-bold text-slate-700">نتيجتك في هذه الجلسة:</span>
        <span className="rounded-lg bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">✓ {score.right}</span>
        <span className="rounded-lg bg-rose-50 px-2 py-0.5 font-bold text-rose-700">✗ {score.wrong}</span>
        <button
          type="button"
          onClick={() => setScore({ right: 0, wrong: 0 })}
          className="ms-auto rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600"
        >
          تصفير
        </button>
      </div>

      {!active ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {ACTIVITIES.map((a) => (
            <button
              key={a.key}
              type="button"
              onClick={() => setActive(a.key)}
              className="flex min-h-[92px] flex-col rounded-3xl border border-slate-200 bg-white p-4 text-start shadow-sm transition hover:border-indigo-300"
            >
              <span className={`inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${a.tint}`}>
                {a.icon} تدريب
              </span>
              <span className="mt-2 text-base font-bold text-slate-900">{a.title}</span>
              <span className="mt-1 text-[13px] leading-relaxed text-slate-600">{a.desc}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setActive(null)}
            className="text-sm font-bold text-indigo-700"
          >
            → رجوع إلى كل التدريبات
          </button>
          {active === "segment" && <SegmentGame onScore={bump} />}
          {active === "opposites" && <OppositesGame onScore={bump} />}
          {active === "classify" && <ClassifyGame onScore={bump} />}
          {active === "sentence" && <SentenceGame onScore={bump} />}
          {active === "map" && <WordMapGame />}
          {active === "network" && <WordNetGame onScore={bump} />}
          {active === "number" && <NumberGame onScore={bump} />}
        </div>
      )}

      <Worksheet />
    </div>
  );
}

/* ------------------------------ أدوات مشتركة ------------------------------ */

function Card({ children }: { children: React.ReactNode }) {
  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">{children}</section>;
}

function Feedback({ status, answer }: { status: "correct" | "wrong" | null; answer: string }) {
  if (!status) return null;
  return (
    <div
      className={`mt-4 rounded-2xl p-3 text-sm font-bold ${
        status === "correct" ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
      }`}
    >
      {status === "correct" ? "✓ إجابة صحيحة" : `✗ الإجابة الصحيحة: ${answer}`}
    </div>
  );
}

function NextButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-4 min-h-[48px] w-full rounded-2xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white"
    >
      التالي
    </button>
  );
}

/* --------------------------------- تقطيع --------------------------------- */

function SegmentGame({ onScore }: { onScore: (ok: boolean) => void }) {
  const make = (avoid?: string) => {
    const item = pickOne(SEGMENT_WORDS, avoid ? SEGMENT_WORDS.find((w) => w.word === avoid) : undefined);
    return { word: item.word, syllables: item.syllables, tiles: shuffle(item.syllables.map((text, i) => ({ text, key: i }))) };
  };
  const [round, setRound] = useState(() => make());
  const [placed, setPlaced] = useState<{ text: string; key: number }[]>([]);
  const [status, setStatus] = useState<"correct" | "wrong" | null>(null);
  const [scored, setScored] = useState(false);

  const add = (tile: { text: string; key: number }) => {
    if (status === "correct") return;
    const next = placed.some((p) => p.key === tile.key) ? placed.filter((p) => p.key !== tile.key) : [...placed, tile];
    setPlaced(next);
    setStatus(null);
    if (next.length === round.syllables.length) {
      const ok = stripDiacritics(next.map((t) => t.text).join("")) === stripDiacritics(round.word);
      setStatus(ok ? "correct" : "wrong");
      if (!scored) {
        onScore(ok);
        setScored(true);
      }
    }
  };

  const next = () => {
    setRound(make(round.word));
    setPlaced([]);
    setStatus(null);
    setScored(false);
  };

  return (
    <Card>
      <p className="text-xs font-bold text-slate-500">رتّبي مقاطع الكلمة</p>
      <p className="mt-1 font-display text-3xl text-slate-900">{round.word}</p>

      <div className="mt-4 min-h-[64px] rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-2">
        <div className="flex flex-wrap gap-2">
          {placed.length === 0 && <span className="p-2 text-sm text-slate-400">اضغطي المقاطع بالترتيب…</span>}
          {placed.map((t, i) => (
            <button
              key={t.key}
              type="button"
              onClick={() => add(t)}
              className="min-h-[44px] rounded-xl bg-indigo-600 px-4 text-base font-bold text-white"
            >
              {t.text}
              <span className="ms-1 text-[10px] opacity-70">{i + 1}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {round.tiles.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => add(t)}
            disabled={placed.some((p) => p.key === t.key)}
            className="min-h-[48px] rounded-xl border border-slate-200 bg-white px-4 text-base font-bold text-slate-800 disabled:opacity-40"
          >
            {t.text}
          </button>
        ))}
      </div>

      <Feedback status={status} answer={round.syllables.join(" | ")} />
      {status && <NextButton onClick={next} />}
    </Card>
  );
}

/* --------------------------------- المضاد -------------------------------- */

function OppositesGame({ onScore }: { onScore: (ok: boolean) => void }) {
  const make = () => {
    const pair = pickOne(OPPOSITE_PAIRS);
    const distractors = shuffle(OPPOSITE_PAIRS.filter((p) => p.opposite !== pair.opposite))
      .slice(0, 3)
      .map((p) => p.opposite);
    return { pair, options: shuffle([pair.opposite, ...distractors]) };
  };
  const [round, setRound] = useState(make);
  const [picked, setPicked] = useState<string | null>(null);

  const choose = (value: string) => {
    if (picked) return;
    setPicked(value);
    onScore(value === round.pair.opposite);
  };

  return (
    <Card>
      <p className="text-xs font-bold text-slate-500">ما مضاد هذه الكلمة؟</p>
      <p className="mt-1 font-display text-3xl text-slate-900">{round.pair.word}</p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {round.options.map((o) => {
          const correct = o === round.pair.opposite;
          const state = !picked ? "" : correct ? "border-emerald-400 bg-emerald-50 text-emerald-800" : o === picked ? "border-rose-300 bg-rose-50 text-rose-800" : "opacity-60";
          return (
            <button
              key={o}
              type="button"
              onClick={() => choose(o)}
              className={`min-h-[52px] rounded-2xl border border-slate-200 bg-white px-4 text-base font-bold text-slate-800 ${state}`}
            >
              {o}
            </button>
          );
        })}
      </div>

      {picked && <Feedback status={picked === round.pair.opposite ? "correct" : "wrong"} answer={round.pair.opposite} />}
      {picked && (
        <NextButton
          onClick={() => {
            setRound(make());
            setPicked(null);
          }}
        />
      )}
    </Card>
  );
}

/* ----------------------------- اسم وفعل وحرف ----------------------------- */

function ClassifyGame({ onScore }: { onScore: (ok: boolean) => void }) {
  const [round, setRound] = useState(() => pickOne(CLASSIFY_WORDS));
  const [picked, setPicked] = useState<string | null>(null);

  const choose = (type: string) => {
    if (picked) return;
    setPicked(type);
    onScore(type === round.type);
  };

  return (
    <Card>
      <p className="text-xs font-bold text-slate-500">الكلمة دي اسم ولا فعل ولا حرف؟</p>
      <p className="mt-1 font-display text-3xl text-slate-900">{round.word}</p>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {CLASSIFY_TYPES.map((t) => {
          const correct = t === round.type;
          const state = !picked ? "" : correct ? "border-emerald-400 bg-emerald-50 text-emerald-800" : t === picked ? "border-rose-300 bg-rose-50 text-rose-800" : "opacity-60";
          return (
            <button
              key={t}
              type="button"
              onClick={() => choose(t)}
              className={`min-h-[56px] rounded-2xl border border-slate-200 bg-white text-base font-bold text-slate-800 ${state}`}
            >
              {t}
            </button>
          );
        })}
      </div>

      {picked && (
        <p className="mt-3 rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
          {round.word} — {round.type}: {round.note}
        </p>
      )}
      {picked && (
        <NextButton
          onClick={() => {
            setRound(pickOne(CLASSIFY_WORDS, round));
            setPicked(null);
          }}
        />
      )}
    </Card>
  );
}

/* --------------------------- الجملة الاسمية والفعلية --------------------------- */

function SentenceGame({ onScore }: { onScore: (ok: boolean) => void }) {
  const make = () => {
    const item = pickOne(SENTENCES);
    return { item, options: shuffle([item.verbal, ...item.wrong]) };
  };
  const [round, setRound] = useState(make);
  const [picked, setPicked] = useState<string | null>(null);

  const choose = (value: string) => {
    if (picked) return;
    setPicked(value);
    onScore(value === round.item.verbal);
  };

  return (
    <Card>
      <p className="text-xs font-bold text-slate-500">حوّلي الجملة الاسمية إلى جملة فعلية</p>
      <p className="mt-1 font-display text-2xl text-slate-900">{round.item.nominal}</p>

      <div className="mt-4 space-y-2">
        {round.options.map((o) => {
          const correct = o === round.item.verbal;
          const state = !picked ? "" : correct ? "border-emerald-400 bg-emerald-50 text-emerald-800" : o === picked ? "border-rose-300 bg-rose-50 text-rose-800" : "opacity-60";
          return (
            <button
              key={o}
              type="button"
              onClick={() => choose(o)}
              className={`block min-h-[52px] w-full rounded-2xl border border-slate-200 bg-white px-4 text-start text-base font-bold text-slate-800 ${state}`}
            >
              {o}
            </button>
          );
        })}
      </div>

      {picked && <Feedback status={picked === round.item.verbal ? "correct" : "wrong"} answer={round.item.verbal} />}
      {picked && (
        <NextButton
          onClick={() => {
            setRound(make());
            setPicked(null);
          }}
        />
      )}
    </Card>
  );
}

/* ------------------------------ خريطة الكلمة ------------------------------ */

function WordMapGame() {
  const [index, setIndex] = useState(0);
  const item = WORD_MAPS[index];

  return (
    <Card>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {WORD_MAPS.map((w, i) => (
          <button
            key={w.word}
            type="button"
            onClick={() => setIndex(i)}
            className={`shrink-0 rounded-full border px-3.5 py-2 text-[13px] font-semibold ${
              i === index ? "border-transparent bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            {w.word}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="font-display text-2xl text-slate-900">{item.word}</p>
          <p className="mt-1 text-sm font-bold text-indigo-700">الجذر: {item.root}</p>
        </div>
        <Row label="المعنى" values={item.meanings} />
        <Row label="المرادفات" values={item.synonyms} />
        {item.antonyms.length > 0 && <Row label="الأضداد" values={item.antonyms} />}
        <Row label="المثنى والجمع" values={item.forms} />
        <Row label="المشتقات" values={item.derivatives} />
        <p className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm leading-relaxed text-emerald-900">
          مثال: {item.sentence}
        </p>
      </div>
    </Card>
  );
}

function Row({ label, values }: { label: string; values: string[] }) {
  return (
    <div>
      <p className="text-[11px] font-bold text-slate-500">{label}</p>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {values.map((v) => (
          <span key={v} className="rounded-lg bg-white px-2.5 py-1 text-[13px] font-semibold text-slate-700 ring-1 ring-slate-200">
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ شبكة الكلمة ------------------------------ */

function WordNetGame({ onScore }: { onScore: (ok: boolean) => void }) {
  const make = () => {
    const net = pickOne(WORD_NETS);
    return { net, tiles: shuffle([...net.family, ...net.others]) };
  };
  const [round, setRound] = useState(make);
  const [chosen, setChosen] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const toggle = (word: string) => {
    if (checked) return;
    setChosen((c) => (c.includes(word) ? c.filter((w) => w !== word) : [...c, word]));
  };

  const check = () => {
    setChecked(true);
    const right = round.net.family.every((w) => chosen.includes(w)) && chosen.every((w) => round.net.family.includes(w));
    onScore(right);
  };

  return (
    <Card>
      <p className="text-xs font-bold text-slate-500">اختاري كل الكلمات من عائلة الجذر</p>
      <p className="mt-1 font-display text-2xl text-slate-900">جذر: {round.net.root}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {round.tiles.map((w) => {
          const inFamily = round.net.family.includes(w);
          const picked = chosen.includes(w);
          const state = !checked
            ? picked
              ? "border-indigo-400 bg-indigo-50 text-indigo-800"
              : "border-slate-200 bg-white text-slate-700"
            : inFamily
              ? "border-emerald-400 bg-emerald-50 text-emerald-800"
              : picked
                ? "border-rose-300 bg-rose-50 text-rose-800"
                : "border-slate-200 bg-white text-slate-400";
          return (
            <button
              key={w}
              type="button"
              onClick={() => toggle(w)}
              className={`min-h-[46px] rounded-xl border px-4 text-base font-bold ${state}`}
            >
              {w}
            </button>
          );
        })}
      </div>

      {!checked ? (
        <button
          type="button"
          onClick={check}
          disabled={chosen.length === 0}
          className="mt-4 min-h-[48px] w-full rounded-2xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
        >
          تحقّقي من الإجابة
        </button>
      ) : (
        <NextButton
          onClick={() => {
            setRound(make());
            setChosen([]);
            setChecked(false);
          }}
        />
      )}
    </Card>
  );
}

/* ------------------------ المفرد والمثنى والجمع ------------------------ */

function NumberGame({ onScore }: { onScore: (ok: boolean) => void }) {
  const make = () => {
    const item = pickOne(NUMBER_FORMS);
    const dualOptions = shuffle([item.dual, ...shuffle(NUMBER_FORMS.filter((n) => n.dual !== item.dual)).slice(0, 2).map((n) => n.dual)]);
    const pluralOptions = shuffle([item.plural, ...shuffle(NUMBER_FORMS.filter((n) => n.plural !== item.plural)).slice(0, 2).map((n) => n.plural)]);
    return { item, dualOptions, pluralOptions };
  };
  const [round, setRound] = useState(make);
  const [dual, setDual] = useState<string | null>(null);
  const [plural, setPlural] = useState<string | null>(null);

  const done = dual !== null && plural !== null;

  const choose = (kind: "dual" | "plural", value: string) => {
    if (kind === "dual" && dual) return;
    if (kind === "plural" && plural) return;
    if (kind === "dual") setDual(value);
    else setPlural(value);
    if ((kind === "dual" ? true : dual !== null) && (kind === "plural" ? true : plural !== null)) {
      const ok = (kind === "dual" ? value === round.item.dual : dual === round.item.dual) && (kind === "plural" ? value === round.item.plural : plural === round.item.plural);
      onScore(ok);
    }
  };

  return (
    <Card>
      <p className="text-xs font-bold text-slate-500">المفرد</p>
      <p className="mt-1 font-display text-3xl text-slate-900">{round.item.singular}</p>

      <p className="mt-4 text-xs font-bold text-slate-500">المثنى</p>
      <div className="mt-1 grid grid-cols-3 gap-2">
        {round.dualOptions.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => choose("dual", o)}
            className={`min-h-[48px] rounded-xl border px-2 text-sm font-bold ${
              dual ? (o === round.item.dual ? "border-emerald-400 bg-emerald-50 text-emerald-800" : o === dual ? "border-rose-300 bg-rose-50 text-rose-800" : "border-slate-200 bg-white text-slate-500") : "border-slate-200 bg-white text-slate-800"
            }`}
          >
            {o}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs font-bold text-slate-500">الجمع</p>
      <div className="mt-1 grid grid-cols-3 gap-2">
        {round.pluralOptions.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => choose("plural", o)}
            className={`min-h-[48px] rounded-xl border px-2 text-sm font-bold ${
              plural ? (o === round.item.plural ? "border-emerald-400 bg-emerald-50 text-emerald-800" : o === plural ? "border-rose-300 bg-rose-50 text-rose-800" : "border-slate-200 bg-white text-slate-500") : "border-slate-200 bg-white text-slate-800"
            }`}
          >
            {o}
          </button>
        ))}
      </div>

      {done && (
        <NextButton
          onClick={() => {
            setRound(make());
            setDual(null);
            setPlural(null);
          }}
        />
      )}
    </Card>
  );
}

/* ------------------------- ورقة عمل للطباعة (بدون أسماء) ------------------------- */

function Worksheet() {
  const [count, setCount] = useState(6);
  const items = useMemo(() => shuffle(SEGMENT_WORDS).slice(0, count), [count]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5">
      <h2 className="text-base font-bold text-slate-900">ورقة عمل للطباعة</h2>
      <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
        ورقة تدريب على تقطيع الكلمات، تطبعيها للتلاميذ. الورقة من غير أي أسماء أو درجات، ومش بتتحفظ في المنصة.
      </p>
      <div className="mt-3 flex items-center gap-2">
        <label className="text-xs font-bold text-slate-600" htmlFor="ws-count">
          عدد الكلمات
        </label>
        <select
          id="ws-count"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
        >
          {[4, 6, 8, 10].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => window.print()}
          className="ms-auto min-h-[44px] rounded-xl bg-slate-900 px-4 text-sm font-bold text-white"
        >
          🖨️ طباعة الورقة
        </button>
      </div>

      <div className="mt-4 hidden print:block">
        <h3 className="text-lg font-bold">ورقة عمل — تقطيع الكلمات</h3>
        <p className="text-sm">الاسم: ................................ التاريخ: ................</p>
        <ol className="mt-4 list-decimal space-y-3 ps-6 text-base">
          {items.map((w) => (
            <li key={w.word}>
              <span className="font-bold">{w.word}</span>
              <span className="text-slate-500"> — اكتبي مقاطعها: ................ / ................ / ................</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
