"use client";

/*
  Home care (Personalise): up to 3 items from the therapist, each with a suggested time.
  The client is told when to do each one, and each follow-up checks whether they did.
*/

import { Clock, Plus, X } from "lucide-react";
import { homeCare as t, type HomeCareItem } from "@/copy/wording";
import { cx, inputCls } from "./ui";

type Done = "Yes" | "Partly" | "No";

/** What the client sees: each item with its suggested time. */
export function HomeCareList({ items, compact }: { items: HomeCareItem[]; compact?: boolean }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((i) => (
        <li key={i.id} className={cx("rounded-xl bg-tape-wash/60", compact ? "px-3 py-2" : "p-3")}>
          <span className="block font-medium">{i.text}</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-sm text-tape-deep">
            <Clock size={14} aria-hidden /> {i.when}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Therapist: write up to 3 items and pick a suggested time for each. */
export function HomeCareEditor({ items, onChange }: { items: HomeCareItem[]; onChange: (v: HomeCareItem[]) => void }) {
  const set = (i: number, patch: Partial<HomeCareItem>) => onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <fieldset>
      <legend className="text-[15px] font-semibold">{t.title}</legend>
      <p className="mt-0.5 mb-3 text-sm text-ink-soft">{t.intro}</p>
      <ul className="flex flex-col gap-3">
        {items.map((item, i) => (
          <li key={item.id} className="rounded-xl border border-line bg-white p-3">
            <div className="flex items-start gap-2">
              <label className="flex-1">
                <span className="sr-only">Home care item {i + 1}</span>
                <input className={inputCls} value={item.text} maxLength={80} onChange={(e) => set(i, { text: e.target.value })} />
              </label>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, j) => j !== i))}
                className="grid h-12 w-10 shrink-0 place-items-center rounded-lg text-ink-soft hover:bg-mist"
                aria-label={`Remove ${item.text || "this item"}`}
              >
                <X size={18} />
              </button>
            </div>
            <label className="mt-2 block">
              <span className="mb-1 block text-sm font-semibold">{t.suggested}</span>
              <select className={inputCls} value={item.when} onChange={(e) => set(i, { when: e.target.value })}>
                {t.whenOptions.map((w) => (
                  <option key={w}>{w}</option>
                ))}
              </select>
            </label>
          </li>
        ))}
      </ul>
      {items.length < t.max ? (
        <button
          type="button"
          onClick={() => onChange([...items, { id: `h${Date.now()}`, text: "", when: t.whenOptions[0] }])}
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-paper px-3.5 text-sm font-semibold text-tape"
        >
          <Plus size={17} aria-hidden /> Add an item
        </button>
      ) : (
        <p className="mt-3 text-sm text-ink-soft">That&apos;s the maximum of {t.max}. Fewer items are easier to keep up.</p>
      )}
    </fieldset>
  );
}

/** Follow-up: did you do each item? */
export function HomeCareCheck({
  items,
  value,
  onChange,
}: {
  items: HomeCareItem[];
  value: Record<string, Done>;
  onChange: (v: Record<string, Done>) => void;
}) {
  return (
    <fieldset>
      <legend className="text-[17px] font-semibold">{t.checkQuestion}</legend>
      <ul className="mt-3 flex flex-col gap-4">
        {items.map((i) => (
          <li key={i.id}>
            <p id={`hc-${i.id}`} className="font-medium">
              {i.text}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-soft">
              <Clock size={14} aria-hidden /> Suggested: {i.when.charAt(0).toLowerCase() + i.when.slice(1)}
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-labelledby={`hc-${i.id}`}>
              {t.answers.map((a) => (
                <button
                  key={a}
                  type="button"
                  role="radio"
                  aria-checked={value[i.id] === a}
                  onClick={() => onChange({ ...value, [i.id]: a })}
                  className={cx(
                    "min-h-12 rounded-xl border text-[15px] font-semibold",
                    value[i.id] === a ? "border-ink bg-ink text-white" : "border-line bg-white",
                  )}
                >
                  {a}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

/** Overall answer from item answers, for older views and reports. */
export function overallDone(v: Record<string, Done>): Done {
  const a = Object.values(v);
  if (a.length && a.every((x) => x === "Yes")) return "Yes";
  if (a.length && a.every((x) => x === "No")) return "No";
  return "Partly";
}
