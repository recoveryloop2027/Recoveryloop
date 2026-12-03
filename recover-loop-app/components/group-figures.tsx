import { ShieldCheck } from "lucide-react";
import { employer } from "@/lib/mock-extra";
import { Bar } from "./release";
import { Panel, SectionTitle } from "./ui";

/** Minimum group size for any employer figure. Enforced here, not just in the copy. */
export const MIN_GROUP = 20;

export function GroupRule() {
  return (
    <p className="flex items-start gap-2 text-sm text-ink-soft">
      <ShieldCheck size={16} className="mt-0.5 shrink-0 text-good" aria-hidden />
      Group figures only. Nothing is shown for fewer than {MIN_GROUP} workers, and you never see anyone&apos;s answers.
    </p>
  );
}

/** Areas of tension reported in the baseline survey, as a share of workers who answered. */
export function AreasPanel() {
  const n = employer.baselineAnswered;
  return (
    <Panel>
      <SectionTitle>Where workers feel tension</SectionTitle>
      {n < MIN_GROUP ? (
        <p className="text-ink-soft">Hidden until {MIN_GROUP} workers have answered the baseline survey.</p>
      ) : (
        <>
          <p className="-mt-1 mb-4 text-sm text-ink-soft">From the voluntary baseline survey ({n} workers answered).</p>
          <ul className="flex flex-col gap-3">
            {employer.areas.map((a) => (
              <li key={a.area}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{a.area}</span>
                  <span className="font-semibold">{a.pct}%</span>
                </div>
                <Bar value={a.pct} />
              </li>
            ))}
          </ul>
        </>
      )}
    </Panel>
  );
}
