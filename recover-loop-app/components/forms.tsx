"use client";

// Easy-to-tap form pieces shared by the client's assessment, before-session and after-session screens.

import { useId, useState, type CSSProperties } from "react";
import { activityOptions } from "@/copy/wording";
import { cx, inputCls } from "./ui";

/**
 * 0 to 10 rating as a slider (numeric rating scale). Shows "–" until the client moves it,
 * so an untouched slider is never saved as a 5. Arrow keys move it one step.
 * `feedback` is fixed text picked by the number (never AI).
 */
export function Scale({
  label,
  ends,
  value,
  onChange,
  feedback,
}: {
  label: string;
  ends: readonly [string, string];
  value: number | null;
  onChange: (v: number) => void;
  feedback?: readonly { upTo: number; text: string }[];
}) {
  const id = useId();
  const set = value !== null;
  const shown = value ?? 5;
  const message = set ? feedback?.find((f) => value <= f.upTo)?.text : undefined;
  const pick = (e: { currentTarget: HTMLInputElement }) => onChange(Number(e.currentTarget.value));
  const valueText = !set
    ? "Not answered yet"
    : `${value} out of 10${value === 0 ? `, ${ends[0].toLowerCase()}` : value === 10 ? `, ${ends[1].toLowerCase()}` : ""}`;

  return (
    <div>
      <label htmlFor={id} className="block text-[17px] font-semibold">
        {label}
      </label>
      <div className="mt-3 flex items-baseline justify-center gap-1.5" aria-hidden>
        <span className={cx("font-display text-[52px] leading-none font-semibold tabular-nums", set ? "text-tape" : "text-line")}>
          {set ? value : "–"}
        </span>
        <span className="text-[16px] font-medium text-ink-soft">/ 10</span>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={10}
        step={1}
        value={shown}
        onChange={pick}
        onPointerUp={pick}
        onKeyUp={pick}
        aria-valuetext={valueText}
        className={cx("likert mt-2", !set && "likert-unset")}
        style={{ "--fill": `${set ? value * 10 : 0}%` } as CSSProperties}
      />
      <div className="flex justify-between px-[9px] text-[13px] font-medium text-ink-soft" aria-hidden>
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} className="w-3 text-center tabular-nums">
            {i}
          </span>
        ))}
      </div>
      <div className="mt-1.5 flex justify-between gap-4 text-[13px] leading-snug text-ink-soft">
        <span>{ends[0]}</span>
        <span className="text-right">{ends[1]}</span>
      </div>
      {!set && <p className="mt-2 text-center text-sm text-ink-soft">Slide or tap to choose.</p>}
      {message && (
        <p className="mt-3 rounded-xl bg-tape-wash px-3.5 py-2.5 text-[15px] text-tape-deep" aria-live="polite">
          You chose {value}. {message}
        </p>
      )}
    </div>
  );
}

/** "What do you do to stay active?": several activities, "Something else" with a text box, or "Not active right now" on its own. */
export function ActivityPicker({
  value,
  onChange,
  other,
  onOtherChange,
  label = activityOptions.question,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  other: string;
  onOtherChange: (v: string) => void;
  label?: string;
}) {
  const o = activityOptions;
  const otherOn = value.includes(o.other);
  const toggle = (item: string) => {
    if (value.includes(item)) {
      onChange(value.filter((x) => x !== item));
      if (item === o.other) onOtherChange("");
      return;
    }
    // "Not active right now" can't be picked with anything else
    if (item === o.none) {
      onChange([o.none]);
      onOtherChange("");
    } else onChange([...value.filter((x) => x !== o.none), item]);
  };
  const chip = (item: string) => {
    const on = value.includes(item);
    return (
      <button
        key={item}
        type="button"
        role="checkbox"
        aria-checked={on}
        onClick={() => toggle(item)}
        className={cx(
          "inline-flex min-h-12 items-center gap-2.5 rounded-full border-[1.5px] pr-4 pl-3 text-[15px] font-medium",
          on ? "border-tape bg-tape-wash font-semibold text-tape-deep" : "border-line bg-white text-ink",
        )}
      >
        <span
          className={cx("grid h-5 w-5 shrink-0 place-items-center rounded-md border-2", on ? "border-tape bg-tape" : "border-ink-soft")}
          aria-hidden
        >
          {on && (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-white" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          )}
        </span>
        {item}
      </button>
    );
  };
  return (
    <fieldset>
      <legend className="text-[17px] font-semibold">{label}</legend>
      <p className="mt-0.5 mb-3 text-sm text-ink-soft">Tap all that apply.</p>
      <div className="flex flex-wrap gap-2.5">{[...o.items, o.other].map(chip)}</div>
      {otherOn && (
        <label className="mt-3.5 block">
          <span className="mb-1.5 block text-sm font-medium text-ink-soft">{o.otherLabel}</span>
          <input className={inputCls} maxLength={80} placeholder={o.otherPlaceholder} value={other} onChange={(e) => onOtherChange(e.target.value)} />
        </label>
      )}
      <div className="my-4 flex items-center gap-3 text-sm text-ink-soft" aria-hidden>
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="flex flex-wrap gap-2.5">{chip(o.none)}</div>
    </fieldset>
  );
}

/** Small controlled wrapper so pages can use ActivityPicker with one line. */
export function useActivities(initial: string[] = []) {
  const [value, setValue] = useState<string[]>(initial);
  const [other, setOther] = useState("");
  return { value, onChange: setValue, other, onOtherChange: setOther };
}

/** Tap one or several chips. */
export function Chips({
  label,
  hint,
  options,
  value,
  onChange,
  single,
}: {
  label: string;
  hint?: string;
  options: readonly string[];
  value: string[];
  onChange: (v: string[]) => void;
  single?: boolean;
}) {
  const toggle = (o: string) => {
    if (single) return onChange(value.includes(o) ? [] : [o]);
    onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o]);
  };
  return (
    <fieldset>
      <legend className="text-[17px] font-semibold">{label}</legend>
      <p className="mt-0.5 mb-3 text-sm text-ink-soft">{hint ?? (single ? "Tap one." : "Tap all that apply.")}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(o)}
              className={cx(
                "min-h-11 rounded-full border px-4 text-[15px] font-medium",
                on ? "border-tape bg-tape-wash text-tape-deep" : "border-line bg-white text-ink",
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** One line with a Yes / No answer. */
export function YesNo({ text, value, onChange }: { text: string; value: "yes" | "no" | undefined; onChange: (v: "yes" | "no") => void }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-[15px]">{text}</span>
      <div className="grid shrink-0 grid-cols-2 gap-2 sm:w-40" role="radiogroup" aria-label={text}>
        {(["no", "yes"] as const).map((v) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={value === v}
            onClick={() => onChange(v)}
            className={cx(
              "min-h-11 rounded-xl border text-[15px] font-semibold",
              value === v ? (v === "yes" ? "border-warn bg-warn text-white" : "border-ink bg-ink text-white") : "border-line bg-white",
            )}
          >
            {v === "yes" ? "Yes" : "No"}
          </button>
        ))}
      </div>
    </div>
  );
}

/** "Step 2 of 5" with a bar. */
export function StepBar({ steps, current }: { steps: readonly string[]; current: number }) {
  return (
    <div className="mb-5" aria-label={`Step ${current + 1} of ${steps.length}: ${steps[current]}`}>
      <div className="flex gap-1.5">
        {steps.map((s, i) => (
          <span key={s} className={cx("h-1.5 flex-1 rounded-full", i <= current ? "bg-tape" : "bg-line")} />
        ))}
      </div>
      <p className="mt-2 text-sm text-ink-soft">
        Step {current + 1} of {steps.length}: <strong className="text-ink">{steps[current]}</strong>
      </p>
    </div>
  );
}
