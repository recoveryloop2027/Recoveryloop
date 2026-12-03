"use client";

import { X } from "lucide-react";
import { hops, tensionLabels } from "@/copy/wording";
import { allSpots, spotLabel, techniques, type SpotKey } from "@/lib/regions";
import { cx, inputCls } from "../ui";
import { tensionColors, tensionFills } from "@/lib/body-colors";
import { BodyMap, TensionLegend } from "./body-map";

type Entry = { tension: number; techniques: string[]; findings?: string[] };
export type BodyEntries = Partial<Record<SpotKey, Entry>>;

/** Therapist editor (the Palpation in HOPS): tap the 3D body, then set tension, what you felt and techniques. */
export function BodyMapEditor({
  entries,
  onChange,
  selected,
  onSelect,
}: {
  entries: BodyEntries;
  onChange: (e: BodyEntries) => void;
  selected: SpotKey | null;
  onSelect: (s: SpotKey | null) => void;
}) {
  const fills = tensionFills(
    Object.fromEntries(Object.entries(entries).map(([k, v]) => [k, v?.tension ?? 0])) as Partial<Record<SpotKey, number>>,
  );
  const current = selected ? entries[selected] : undefined;

  const update = (spot: SpotKey, patch: Partial<Entry>) => {
    const prev = entries[spot] ?? { tension: 1, techniques: [] };
    onChange({ ...entries, [spot]: { ...prev, ...patch } });
  };
  const remove = (spot: SpotKey) => {
    const next = { ...entries };
    delete next[spot];
    onChange(next);
    onSelect(null);
  };

  const pick = (s: SpotKey) => {
    onSelect(s);
    if (!entries[s]) update(s, { tension: 1 });
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        <BodyMap fills={fills} selected={selected} onSelect={pick} className="h-[440px] sm:h-[520px]" />
        <div className="mt-3">
          <TensionLegend />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {selected ? (
          <div className="rounded-2xl border-2 border-tape bg-paper p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold">{spotLabel(selected)}</h3>
              <button
                type="button"
                onClick={() => onSelect(null)}
                className="grid h-9 w-9 place-items-center rounded-lg text-ink-soft hover:bg-mist"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <fieldset className="mt-3">
              <legend className="mb-2 text-[15px] font-semibold">Tension</legend>
              <div className="grid grid-cols-4 gap-1.5">
                {tensionLabels.map((l, i) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={(current?.tension ?? 0) === i}
                    onClick={() => (i === 0 ? remove(selected) : update(selected, { tension: i }))}
                    className={cx(
                      "flex min-h-12 flex-col items-center justify-center rounded-xl border text-[13px] font-semibold",
                      (current?.tension ?? 0) === i ? "border-ink bg-ink text-white" : "border-line bg-white text-ink",
                    )}
                  >
                    <span className="mb-1 h-2.5 w-2.5 rounded-full border border-black/10" style={{ background: tensionColors[i] }} />
                    {l}
                  </button>
                ))}
              </div>
            </fieldset>

            {current && (
              <fieldset className="mt-4">
                <legend className="mb-2 text-[15px] font-semibold">What you felt</legend>
                <div className="flex flex-wrap gap-2">
                  {hops.palpationFindings.map((f) => {
                    const list = current.findings ?? [];
                    const on = list.includes(f);
                    return (
                      <button
                        key={f}
                        type="button"
                        aria-pressed={on}
                        onClick={() => update(selected, { findings: on ? list.filter((x) => x !== f) : [...list, f] })}
                        className={cx(
                          "min-h-10 rounded-full border px-3.5 text-sm font-medium",
                          on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft",
                        )}
                      >
                        {f}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {current && (
              <fieldset className="mt-4">
                <legend className="mb-2 text-[15px] font-semibold">Techniques</legend>
                <div className="flex flex-wrap gap-2">
                  {techniques.map((t) => {
                    const on = current.techniques.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={on}
                        onClick={() =>
                          update(selected, {
                            techniques: on ? current.techniques.filter((x) => x !== t) : [...current.techniques, t],
                          })
                        }
                        className={cx(
                          "min-h-10 rounded-full border px-3.5 text-sm font-medium",
                          on ? "border-tape bg-tape-wash text-tape-deep" : "border-line bg-white text-ink-soft",
                        )}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line p-4 text-[15px] text-ink-soft">
            Tap an area on the body to add or change it. Turn the body to reach the back and sides.
          </div>
        )}

        <div>
          <h3 className="mb-2 text-[15px] font-semibold">Areas you worked on</h3>
          <ul className="flex flex-col gap-1.5">
            {(Object.keys(entries) as SpotKey[]).map((k) => (
              <li key={k}>
                <button
                  type="button"
                  onClick={() => onSelect(k)}
                  className={cx(
                    "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left",
                    selected === k ? "border-tape bg-tape-wash" : "border-line bg-paper",
                  )}
                >
                  <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ background: tensionColors[entries[k]!.tension] }} />
                  <span className="flex-1 font-medium">{spotLabel(k)}</span>
                  <span className="text-right text-sm text-ink-soft">
                    {[tensionLabels[entries[k]!.tension], ...(entries[k]!.findings ?? []), ...entries[k]!.techniques].join(", ")}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <label className="mt-2 block">
            <span className="sr-only">Add an area from a list</span>
            <select
              className={inputCls}
              value=""
              onChange={(e) => e.target.value && pick(e.target.value as SpotKey)}
            >
              <option value="">Add an area from a list…</option>
              {allSpots
                .filter((s) => !entries[s])
                .map((s) => (
                  <option key={s} value={s}>
                    {spotLabel(s)}
                  </option>
                ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
