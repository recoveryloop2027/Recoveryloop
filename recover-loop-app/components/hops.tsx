"use client";

/*
  HOPS assessment pieces for the therapist: History, Observation, Palpation, Special tests.
  Findings only, in the therapist's words. Nothing here diagnoses, and AI never adds a finding
  the therapist didn't say (it can only pre-fill from the voice note for them to check).
*/

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { hops, type TestResult } from "@/copy/wording";
import { cx, inputCls } from "./ui";

export type TestRow = { id: string; left: TestResult; right: TestResult; note: string; leftValue?: string; rightValue?: string };

/** Big letter and name for each HOPS section. */
export function HopsHeading({ letter, sub }: { letter: "H" | "O" | "P" | "S"; sub?: string }) {
  const step = hops.steps.find((s) => s.id === letter)!;
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ink font-display text-[17px] font-bold text-white" aria-hidden>
        {letter}
      </span>
      <div>
        <h2 className="text-lg leading-tight font-semibold">{step.name}</h2>
        <p className="text-sm text-ink-soft">{sub ?? step.from}</p>
      </div>
    </div>
  );
}

/** Jump links: H O P S. */
export function HopsNav() {
  return (
    <nav aria-label="Assessment sections" className="mb-5 grid grid-cols-4 gap-1.5">
      {hops.steps.map((s) => (
        <a
          key={s.id}
          href={`#hops-${s.id}`}
          className="flex min-h-12 flex-col items-center justify-center rounded-xl border border-line bg-paper text-center hover:border-tape"
        >
          <span className="font-display text-[17px] leading-none font-bold">{s.id}</span>
          <span className="mt-0.5 text-[12px] text-ink-soft">{s.name}</span>
        </a>
      ))}
    </nav>
  );
}

/** O: what the therapist saw. */
export function ObservationFields({
  value,
  onChange,
  note,
  onNoteChange,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  note: string;
  onNoteChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="What you saw">
        {hops.observation.map((o) => {
          const on = value.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
              className={cx(
                "min-h-10 rounded-full border px-3.5 text-sm font-medium",
                on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft",
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
      <label className="mt-3 block">
        <span className="mb-1.5 block text-[15px] font-semibold">In your words (optional)</span>
        <input className={inputCls} value={note} onChange={(e) => onNoteChange(e.target.value)} placeholder="For example, standing posture, how they walked in" />
      </label>
    </div>
  );
}

/** S: special tests, left and right recorded separately. */
export function SpecialTests({ rows, onChange }: { rows: TestRow[]; onChange: (r: TestRow[]) => void }) {
  const [adding, setAdding] = useState("");
  const set = (i: number, patch: Partial<TestRow>) => onChange(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const unused = hops.tests.filter((t) => !rows.some((r) => r.id === t.id));

  return (
    <div>
      {rows.length === 0 && <p className="mb-3 text-[15px] text-ink-soft">No tests recorded for this session.</p>}
      <ul className="flex flex-col gap-3">
        {rows.map((r, i) => {
          const t = hops.tests.find((x) => x.id === r.id)!;
          return (
            <li key={r.id} className="rounded-xl border border-line bg-white p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-ink-soft">{t.what}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onChange(rows.filter((_, j) => j !== i))}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-ink-soft hover:bg-mist"
                  aria-label={`Remove ${t.name}`}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["left", "right"] as const).map((side) => (
                  <label key={side} className="block">
                    <span className="mb-1 block text-sm font-semibold">{side === "left" ? "Left" : "Right"}</span>
                    <select
                      className={cx(inputCls, r[side] === "Brought on symptoms" && "border-warn", r[side] === "Restricted" && "border-tension-2")}
                      value={r[side]}
                      onChange={(e) => set(i, { [side]: e.target.value as TestResult })}
                    >
                      {hops.testResults.map((res) => (
                        <option key={res}>{res}</option>
                      ))}
                    </select>
                    {t.unit && (
                      <span className="mt-1.5 flex items-center gap-2">
                        <input
                          className={cx(inputCls, "min-h-11")}
                          inputMode="decimal"
                          aria-label={`${t.name}, ${side}, measurement in ${t.unit}`}
                          placeholder="Measure"
                          value={r[side === "left" ? "leftValue" : "rightValue"] ?? ""}
                          onChange={(e) => set(i, { [side === "left" ? "leftValue" : "rightValue"]: e.target.value.replace(/[^\d.]/g, "") })}
                        />
                        <span className="shrink-0 text-sm text-ink-soft">{t.unit}</span>
                      </span>
                    )}
                  </label>
                ))}
              </div>
              <label className="mt-2 block">
                <span className="sr-only">Note for {t.name}</span>
                <input className={inputCls} value={r.note} placeholder="Note (optional), for example a measurement" onChange={(e) => set(i, { note: e.target.value })} />
              </label>
            </li>
          );
        })}
      </ul>
      {unused.length > 0 && (
        <div className="mt-3 flex gap-2">
          <label className="flex-1">
            <span className="sr-only">Choose a test to add</span>
            <select className={inputCls} value={adding} onChange={(e) => setAdding(e.target.value)}>
              <option value="">Add a test…</option>
              {unused.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}: {t.what.toLowerCase()}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            disabled={!adding}
            onClick={() => {
              onChange([...rows, { id: adding, left: "Not tested", right: "Not tested", note: "" }]);
              setAdding("");
            }}
            className="inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-line bg-paper px-4 font-semibold text-tape disabled:opacity-50"
          >
            <Plus size={18} aria-hidden /> Add
          </button>
        </div>
      )}
      <p className="mt-3 text-sm text-ink-soft">{hops.referNote}</p>
    </div>
  );
}
