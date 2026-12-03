"use client";

import { useState } from "react";
import { BodyMap, FrequencyLegend, TensionLegend } from "@/components/body-map/body-map";
import { AreaHistory, HistoryViewSwitch } from "@/components/history";
import { frequencyColors, tensionFills } from "@/lib/body-colors";
import { PageHeader, Panel, cx } from "@/components/ui";
import { sessions } from "@/lib/mock-data";
import type { SpotKey } from "@/lib/regions";

export default function BodyHistory() {
  const [mode, setMode] = useState<string>("all"); // "all" or a session id
  const [selected, setSelected] = useState<SpotKey | null>("CALF.LEFT");

  const counts: Partial<Record<SpotKey, number>> = {};
  sessions.forEach((s) => (Object.keys(s.spots) as SpotKey[]).forEach((k) => (counts[k] = (counts[k] ?? 0) + 1)));
  const session = sessions.find((s) => s.id === mode);
  const fills =
    mode === "all"
      ? Object.fromEntries(Object.entries(counts).map(([k, n]) => [k, frequencyColors[Math.min(4, n!)]]))
      : tensionFills(session!.spots);

  return (
    <>
      <PageHeader title="My history" intro="Turn the body and tap an area to see everything that has happened to it." />
      <HistoryViewSwitch active="body" />
      <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {[{ id: "all", label: "All sessions" }, ...sessions.map((s) => ({ id: s.id, label: s.date.replace(" 2026", "") }))].map((o) => (
          <button
            key={o.id}
            onClick={() => setMode(o.id)}
            aria-pressed={mode === o.id}
            className={cx("min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold", mode === o.id ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink-soft")}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <BodyMap fills={fills} selected={selected} onSelect={setSelected} initialView="back" className="h-[440px] sm:h-[560px]" />
          <div className="mt-3">{mode === "all" ? <FrequencyLegend /> : <TensionLegend />}</div>
        </div>
        <Panel>
          {selected ? <AreaHistory spot={selected} /> : <p className="text-ink-soft">Tap an area on the body to see its history.</p>}
        </Panel>
      </div>
    </>
  );
}
