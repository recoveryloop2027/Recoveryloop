"use client";

import { figureOptions, genderOptions, pregnancyToggle, type Gender } from "@/copy/wording";
import { defaultsFor, saveDemoProfile, useDemoProfile } from "@/lib/demo-profile";
import { Chips } from "./forms";
import { cx, inputCls } from "./ui";

/**
 * Gender (inclusive options), the body figure for the 3D map, and whether safety checks
 * include the pregnancy question. Picking a gender sets sensible defaults for the other two;
 * the client can change either.
 */
export function GenderFields({ showFigure = true }: { showFigure?: boolean }) {
  const p = useDemoProfile();
  const pick = (g: Gender) => saveDemoProfile({ gender: g, ...defaultsFor(g) });

  return (
    <div className="flex flex-col gap-5">
      <div>
        <Chips
          label="How do you describe your gender?"
          hint="Tap one. This helps us show the right questions and body figure."
          options={genderOptions}
          value={[p.gender]}
          onChange={(v) => v[0] && pick(v[0] as Gender)}
          single
        />
        {p.gender === "Prefer to self-describe" && (
          <label className="mt-3 block">
            <span className="mb-1.5 block text-sm font-medium text-ink-soft">In your own words</span>
            <input
              className={inputCls}
              maxLength={60}
              value={p.selfDescribed}
              onChange={(e) => saveDemoProfile({ selfDescribed: e.target.value })}
            />
          </label>
        )}
      </div>

      {showFigure && (
        <fieldset>
          <legend className="text-[17px] font-semibold">Body figure on your body map</legend>
          <p className="mt-0.5 mb-3 text-sm text-ink-soft">Choose the shape you&apos;d like to see. You can change it any time.</p>
          <div className="grid grid-cols-3 gap-2" role="radiogroup">
            {figureOptions.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={p.figure === f.id}
                onClick={() => saveDemoProfile({ figure: f.id })}
                className={cx(
                  "min-h-12 rounded-xl border px-2 text-[14px] font-semibold",
                  p.figure === f.id ? "border-tape bg-tape-wash text-tape-deep" : "border-line bg-white text-ink",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <label className="flex min-h-11 items-start gap-3 rounded-xl border border-line bg-white p-3">
        <input
          type="checkbox"
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#2d4fc4]"
          checked={p.askPregnancy}
          onChange={(e) => saveDemoProfile({ askPregnancy: e.target.checked })}
        />
        <span>
          <span className="block text-[15px] font-semibold">{pregnancyToggle.label}</span>
          <span className="mt-0.5 block text-sm text-ink-soft">{pregnancyToggle.hint}</span>
        </span>
      </label>
    </div>
  );
}
