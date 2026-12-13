"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "./Icons";
import type { Wasla } from "@/lib/wasael";

const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
function ar(n: number) {
  return String(n).replace(/[0-9]/g, (d) => AR_DIGITS[Number(d)]);
}

type Accent = { chip: string; ring: string; button: string; text: string };

export function WasaelGrid({ items, accent }: { items: Wasla[]; accent: Accent }) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const next = useCallback(() => setOpen((i) => (i === null ? null : (i + 1) % items.length)), [items.length]);
  const prev = useCallback(() => setOpen((i) => (i === null ? null : (i - 1 + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, next, prev]);

  const current = open === null ? null : items[open];

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <article key={item.file} className={`min-w-0 overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md ${accent.ring}`}>
            <button type="button" onClick={() => setOpen(i)} className="block w-full bg-slate-50" aria-label={`تكبير ${item.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/wasael/${item.file}`}
                alt={item.title}
                loading="lazy"
                className="mx-auto block h-40 w-full object-contain p-1 sm:h-48"
              />
            </button>
            <div className="min-w-0 p-2.5">
              <h3 className="break-words text-[13px] font-extrabold leading-snug text-slate-900">{item.title}</h3>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className={`mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-2 py-1.5 text-xs font-bold text-white ${accent.button}`}
              >
                <Icon name="expand" className="h-3.5 w-3.5" />
                عرض وتكبير
              </button>
            </div>
          </article>
        ))}
      </div>

      {current && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-950/90 p-3" role="dialog" aria-modal="true" aria-label={current.title}>
          <div className="flex items-center justify-between gap-2 text-white">
            <p className="min-w-0 flex-1 truncate text-sm font-bold">{current.title}</p>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href={`/wasael/${current.file}`}
                download
                className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-bold"
              >
                <Icon name="download" className="h-4 w-4" />
                تحميل
              </a>
              <a
                href={`/wasael/${current.file}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-bold"
              >
                <Icon name="external" className="h-4 w-4" />
                الأصل
              </a>
              <button type="button" onClick={close} className="rounded-lg bg-white/15 p-1.5" aria-label="إغلاق">
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/wasael/${current.file}`} alt={current.title} className="max-h-full max-w-full object-contain" />
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 text-white">
            <button type="button" onClick={prev} className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-xs font-bold">
              <Icon name="next" className="h-4 w-4 rotate-180" />
              السابقة
            </button>
            <span className="text-xs text-white/70">{`${ar(open! + 1)} / ${ar(items.length)}`}</span>
            <button type="button" onClick={next} className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-xs font-bold">
              التالية
              <Icon name="next" className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
