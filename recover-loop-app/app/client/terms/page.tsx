"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { SpecNote } from "@/components/release";
import { PageHeader, cx, inputCls } from "@/components/ui";
import { terms } from "@/lib/mock-extra";

export default function Terms() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>("Trigger point");
  const list = terms.filter((t) => t.term.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHeader title="What these words mean" intro="Tap a word from your session summaries to see what it means." />
      <SpecNote ids="LE2" release="v1">Every explanation is checked by our clinical advisor. At least 30 words at launch.</SpecNote>

      <label className="relative mb-4 block max-w-md">
        <span className="sr-only">Search words</span>
        <Search size={18} className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft" aria-hidden />
        <input className={cx(inputCls, "pl-10")} placeholder="Search, for example ‘trigger point’" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>

      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
        {list.map((t) => {
          const isOpen = open === t.term;
          return (
            <li key={t.term}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : t.term)}
                className="flex min-h-14 w-full items-center justify-between gap-3 px-4 text-left font-semibold"
              >
                {t.term}
                <ChevronDown size={18} className={cx("shrink-0 text-ink-soft transition-transform", isOpen && "rotate-180")} aria-hidden />
              </button>
              {isOpen && <p className="px-4 pb-4 text-[15px] text-ink-soft">{t.text}</p>}
            </li>
          );
        })}
        {list.length === 0 && <li className="p-4 text-ink-soft">No match. Ask your therapist, or try another word.</li>}
      </ul>
      <p className="mt-3 text-sm text-ink-soft">These explanations describe how massage feels and works. They are not medical advice.</p>
    </>
  );
}
