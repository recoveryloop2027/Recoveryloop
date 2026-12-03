"use client";

import { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { SpecNote } from "@/components/release";
import { PageHeader, Panel, Pill, cx } from "@/components/ui";
import { templates } from "@/lib/mock-extra";

export default function Templates() {
  const [def, setDef] = useState("sports");

  return (
    <>
      <PageHeader title="Note templates" intro="Pick the kind of massage for a session and the AI draft uses that technique list." />
      <SpecNote ids="TR8" release="v1">Templates from the 2027 launch, each reviewed by our clinical advisor.</SpecNote>

      <ul className="grid gap-4 sm:grid-cols-2">
        {templates.map((t) => (
          <li key={t.id}>
            <Panel className={cx("h-full", def === t.id && "border-tape")}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold">{t.name}</h2>
                {def === t.id ? (
                  <span className="shrink-0 rounded-full bg-tape px-2.5 py-1 text-[12px] font-semibold text-white">Your default</span>
                ) : (
                  <button type="button" onClick={() => setDef(t.id)} className="min-h-9 shrink-0 text-sm font-semibold text-tape">
                    Make default
                  </button>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {t.techniques.map((x) => (
                  <Pill key={x}>{x}</Pill>
                ))}
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-sm text-ink-soft">
                <BadgeCheck size={16} className="text-good" aria-hidden /> Reviewed by the clinical advisor, {t.reviewed}
              </p>
            </Panel>
          </li>
        ))}
      </ul>
    </>
  );
}
