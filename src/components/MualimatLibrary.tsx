"use client";

import { useMemo, useState } from "react";
import { MOALLEMA_RESOURCES, RESOURCE_CATEGORIES } from "@/lib/mualimat";
import { useToast } from "./Toast";

export function MualimatLibrary() {
  const toast = useToast();
  const [category, setCategory] = useState("الكل");
  const [openId, setOpenId] = useState<string | null>(null);

  const shown = useMemo(
    () => (category === "الكل" ? MOALLEMA_RESOURCES : MOALLEMA_RESOURCES.filter((r) => r.category === category)),
    [category],
  );

  async function copy(r: (typeof MOALLEMA_RESOURCES)[number]) {
    const text = `${r.name}\n\nالهدف: ${r.goal}\n\nطريقة الاستخدام:\n${r.usage}\n\nما يمكن تعديله: ${r.editable}`;
    try {
      await navigator.clipboard.writeText(text);
      toast.success("تم نسخ المورد");
    } catch {
      toast.error("تعذر النسخ تلقائيًا. افتحي المورد وحددي النص.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {RESOURCE_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`shrink-0 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition ${
              category === c
                ? "border-transparent bg-indigo-600 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((r) => {
          const open = openId === r.id;
          return (
            <article key={r.id} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="inline-flex w-fit items-center gap-1 rounded-full bg-fuchsia-50 px-2.5 py-1 text-[11px] font-bold text-fuchsia-700">
                🎓 {r.category}
              </span>
              <h3 className="mt-2 text-base font-bold leading-snug text-slate-900">{r.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.goal}</p>

              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                <span className="rounded-md bg-amber-50 px-2 py-0.5 font-semibold text-amber-700">🎒 {r.audience}</span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">⏱ {r.duration}</span>
                <span className="rounded-md bg-teal-50 px-2 py-0.5 font-semibold text-teal-700">✍️ {r.author}</span>
              </div>

              {open && (
                <div className="mt-4 space-y-3 border-t border-slate-100 pt-3 text-sm text-slate-700">
                  <div>
                    <p className="mb-1 text-[11px] font-bold text-slate-500">طريقة الاستخدام</p>
                    <p className="whitespace-pre-line leading-relaxed">{r.usage}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-[11px] font-bold text-slate-500">ما يمكن تعديله</p>
                    <p className="leading-relaxed">{r.editable}</p>
                  </div>
                  <div className="rounded-2xl bg-amber-50 p-3">
                    <p className="mb-1 text-[11px] font-bold text-amber-800">تجربة الاستخدام</p>
                    <p className="leading-relaxed text-amber-900">{r.note}</p>
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-1 items-end gap-2">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : r.id)}
                  className="min-h-[42px] flex-1 rounded-xl bg-indigo-50 px-3 py-2 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100"
                >
                  {open ? "إخفاء التفاصيل" : "طريقة الاستخدام"}
                </button>
                <button
                  type="button"
                  onClick={() => copy(r)}
                  className="min-h-[42px] rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                  title="نسخ المورد كاملًا"
                >
                  نسخ
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
