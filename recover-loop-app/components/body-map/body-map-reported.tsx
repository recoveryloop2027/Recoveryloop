"use client";

/*
  The client's own body map ("where do you feel tight or sore?") and, in history, the pair of
  maps for one session: where the client felt it before, and what the therapist found by hand.
  Both are kept. Neither confirms or corrects the other.
*/

import { useState } from "react";
import { X } from "lucide-react";
import { bodyMapPair as t, fill, reportedMap, tensionLabels } from "@/copy/wording";
import { reportedColor, reportedFills, tensionColors, tensionFills } from "@/lib/body-colors";
import { allSpots, spotLabel, type SpotKey } from "@/lib/regions";
import { cx, inputCls } from "../ui";
import { BodyMap, TensionLegend } from "./body-map";

/** Client taps areas on the 3D body. Left and right are separate. */
export function BodyMapPicker({
  value,
  onChange,
  label = reportedMap.question,
}: {
  value: SpotKey[];
  onChange: (v: SpotKey[]) => void;
  label?: string;
}) {
  const toggle = (s: SpotKey) => onChange(value.includes(s) ? value.filter((x) => x !== s) : [...value, s]);
  return (
    <fieldset>
      <legend className="text-[17px] font-semibold">{label}</legend>
      <p className="mt-0.5 mb-3 text-sm text-ink-soft">{reportedMap.hint}</p>
      <BodyMap fills={reportedFills(value)} onSelect={toggle} initialView="back" className="h-[400px] sm:h-[480px]" />
      <div className="mt-3" aria-live="polite">
        {value.length === 0 ? (
          <p className="text-sm text-ink-soft">{reportedMap.empty}</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {value.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => toggle(s)}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-white pr-2 pl-3 text-[14px] font-medium"
                  aria-label={`Remove ${spotLabel(s)}`}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: reportedColor }} aria-hidden />
                  {spotLabel(s)}
                  <X size={16} className="text-ink-soft" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <label className="mt-3 block">
        <span className="sr-only">{reportedMap.listLabel}</span>
        <select className={inputCls} value="" onChange={(e) => e.target.value && toggle(e.target.value as SpotKey)}>
          <option value="">{reportedMap.listLabel}</option>
          {allSpots
            .filter((s) => !value.includes(s))
            .map((s) => (
              <option key={s} value={s}>
                {spotLabel(s)}
              </option>
            ))}
        </select>
      </label>
    </fieldset>
  );
}

/**
 * One session's two body maps: where the client felt it before, and what the therapist found.
 * `otherName` is the therapist's first name for the client, and the client's first name for the therapist.
 */
export function BodyMapPair({
  felt,
  found,
  otherName,
  viewer = "client",
}: {
  felt: SpotKey[];
  found: Partial<Record<SpotKey, number>>;
  otherName: string;
  viewer?: "client" | "therapist";
}) {
  const [tab, setTab] = useState<"felt" | "found">("felt");
  const tabs = [
    { id: "felt" as const, label: fill(t.felt[viewer], otherName) },
    { id: "found" as const, label: fill(t.found[viewer], otherName) },
  ];

  // Every area either map mentions, in body order. Areas in both maps come first.
  const order = new Map(allSpots.map((s, i) => [s, i]));
  const rows = [...new Set<SpotKey>([...felt, ...(Object.keys(found) as SpotKey[])])].sort((a, b) => {
    const ab = Number(felt.includes(a) && found[a] !== undefined);
    const bb = Number(felt.includes(b) && found[b] !== undefined);
    return bb - ab || order.get(a)! - order.get(b)!;
  });

  return (
    <div>
      <div role="tablist" aria-label="Which body map" className="mb-3 grid grid-cols-2 gap-1 rounded-xl bg-mist p-1">
        {tabs.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={tab === x.id}
            onClick={() => setTab(x.id)}
            className={cx(
              "min-h-11 rounded-lg px-2 text-[14px] leading-tight font-semibold sm:text-[15px]",
              tab === x.id ? "bg-paper text-ink shadow-sm" : "text-ink-soft",
            )}
          >
            {x.label}
          </button>
        ))}
      </div>
      <BodyMap fills={tab === "felt" ? reportedFills(felt) : tensionFills(found)} initialView="back" className="h-[340px] sm:h-[400px]" />
      <div className="mt-2">
        {tab === "felt" ? (
          <p className="flex items-center gap-1.5 text-sm text-ink-soft">
            <span className="h-3.5 w-3.5 rounded-full" style={{ background: reportedColor }} aria-hidden /> {t.feltKey}
          </p>
        ) : (
          <TensionLegend />
        )}
      </div>

      {/* Area by area. Stacked rows on phones, three columns from tablet width. */}
      <h3 className="mt-5 mb-2 text-[15px] font-semibold">{t.tableTitle}</h3>
      <div className="overflow-hidden rounded-xl border border-line bg-paper text-[14px]">
        <div className="hidden grid-cols-[1.3fr_1fr_1fr] gap-3 px-3 py-2 text-[12px] font-semibold tracking-wide text-ink-soft uppercase sm:grid" aria-hidden>
          <span>Area</span>
          <span>{t.colBefore}</span>
          <span>{t.colSession}</span>
        </div>
        <ul>
          {rows.map((s) => {
            const marked = felt.includes(s);
            const level = found[s];
            return (
              <li key={s} className="grid gap-x-3 gap-y-1.5 border-t border-line px-3 py-3 first:border-t-0 sm:grid-cols-[1.3fr_1fr_1fr] sm:first:border-t">
                <span className="font-semibold">{spotLabel(s)}</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-[104px] shrink-0 text-[13px] text-ink-soft sm:hidden">{t.colBefore}</span>
                  {marked ? (
                    <>
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: reportedColor }} aria-hidden />
                      {t.feltCell}
                    </>
                  ) : (
                    <span className="text-ink-soft">{t.notMarked}</span>
                  )}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-[104px] shrink-0 text-[13px] text-ink-soft sm:hidden">{t.colSession}</span>
                  {level !== undefined ? (
                    <>
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: tensionColors[level] }} aria-hidden />
                      {tensionLabels[level]} tension
                    </>
                  ) : (
                    <span className="text-ink-soft">{t.notWorked}</span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
