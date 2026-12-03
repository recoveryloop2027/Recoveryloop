"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { AreasPanel, GroupRule, MIN_GROUP } from "@/components/group-figures";
import { SpecNote } from "@/components/release";
import { Button, PageHeader, Panel, SectionTitle, cx } from "@/components/ui";
import { employer as e } from "@/lib/mock-extra";

export default function GroupReport() {
  const [week, setWeek] = useState<6 | 12>(6);
  const ready = week === 6;

  return (
    <>
      <PageHeader
        title="Group report"
        intro={`${e.programme} at ${e.name}, ${e.site}.`}
        action={
          <Button variant="secondary" disabled={!ready}>
            <Download size={18} aria-hidden /> Download PDF
          </Button>
        }
      />
      <SpecNote ids="EM2, AS5" release="v1">At first the founder prepares this from the system data and checks it before sending.</SpecNote>

      <div className="mb-6 grid max-w-xs grid-cols-2 gap-2" role="tablist" aria-label="Report">
        {([6, 12] as const).map((w) => (
          <button
            key={w}
            role="tab"
            aria-selected={week === w}
            onClick={() => setWeek(w)}
            className={cx("min-h-11 rounded-xl border font-semibold", week === w ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink-soft")}
          >
            Week {w}
          </button>
        ))}
      </div>

      {!ready ? (
        <Panel>
          <p className="text-ink-soft">The week 12 report will be ready on 6 Dec 2026.</p>
        </Panel>
      ) : (
        <div className="flex flex-col gap-6">
          <Panel>
            <SectionTitle>Summary</SectionTitle>
            <ul className="flex flex-col gap-2 text-[15px]">
              <li>
                <strong>{e.joined} of {e.workers} workers</strong> joined voluntarily ({Math.round((e.joined / e.workers) * 100)}%). Each owns their passport and keeps it if they leave.
              </li>
              <li>
                <strong>{e.onsiteDays} on-site days</strong> so far; {e.attendance}% of places were used.
              </li>
              <li>
                Average satisfaction with on-site sessions: <strong>{e.satisfaction} out of 5</strong>.
              </li>
              <li>
                Group self-rated comfort moved from <strong>{e.comfort.baseline}</strong> at baseline to <strong>{e.comfort.week6}</strong> at week 6 (0–10, {e.baselineAnswered} workers).
              </li>
            </ul>
            <p className="mt-4 text-sm text-ink-soft">This report covers uptake, attendance and how workers say they feel. It does not report clinical outcomes.</p>
          </Panel>
          <AreasPanel />
          <Panel>
            <SectionTitle>What a smaller group looks like</SectionTitle>
            <p className="text-[15px]">
              Night shift (12 workers): <span className="text-ink-soft">hidden, fewer than {MIN_GROUP} workers.</span>
            </p>
          </Panel>
        </div>
      )}

      <div className="mt-6">
        <GroupRule />
      </div>
    </>
  );
}
