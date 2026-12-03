"use client";

import { useState } from "react";
import { SpecNote } from "@/components/release";
import { Notice, PageHeader, Panel, SectionTitle, cx, inputCls } from "@/components/ui";
import { healthCheckRenewal } from "@/copy/wording";
import { AT_RISK_DEFAULT_DAYS, MIN_VISITS_FOR_PATTERN } from "@/lib/insights";
import { clients } from "@/lib/mock-data";

const days = [1, 2, 3, 5, 7, 10, 14, 21, 28];

export default function CheckInSettings() {
  const [chosen, setChosen] = useState<number[]>([3, 10]);
  const [paused, setPaused] = useState<Record<string, boolean>>({ c7: true });
  const [riskDays, setRiskDays] = useState(AT_RISK_DEFAULT_DAYS);
  const [renewMonths, setRenewMonths] = useState<number>(healthCheckRenewal.defaultMonths);

  const toggle = (d: number) => {
    if (chosen.includes(d)) setChosen(chosen.filter((x) => x !== d));
    else if (chosen.length < 4) setChosen([...chosen, d].sort((a, b) => a - b));
  };

  return (
    <>
      <PageHeader title="Check-in settings" intro="When your clients hear from you between sessions, and the defaults behind your dashboard." />
      <SpecNote ids="PE2, TK4" release="v1">Cadence settings and text messages from the 2027 launch. The pilot uses day 3 and day 10 by email.</SpecNote>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>Default follow-up days</SectionTitle>
          <p className="-mt-1 mb-4 text-sm text-ink-soft">Up to 4 per session. You can still change them for one session on the review screen.</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Follow-up days">
            {days.map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={chosen.includes(d)}
                onClick={() => toggle(d)}
                className={cx(
                  "min-h-11 min-w-16 rounded-full border px-3 text-[15px] font-semibold",
                  chosen.includes(d) ? "border-tape bg-tape text-white" : "border-line bg-white",
                )}
              >
                Day {d}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm">
            Chosen: {chosen.length ? chosen.map((d) => `day ${d}`).join(", ") : "none"} ({chosen.length} of 4)
          </p>
          <p className="mt-1 text-sm text-ink-soft">Changes apply to future check-ins only.</p>
        </Panel>

        <Panel>
          <SectionTitle>Channels clients can pick</SectionTitle>
          <ul className="flex flex-col gap-3 text-[15px]">
            {[
              ["Email", "Included", true],
              ["Text message", "Included (about 4p each)", true],
              ["WhatsApp", "Later", false],
            ].map(([name, detail, on]) => (
              <li key={name as string} className="flex items-center justify-between gap-3">
                <span>
                  <span className="font-semibold">{name}</span> <span className="text-sm text-ink-soft">· {detail}</span>
                </span>
                <input type="checkbox" defaultChecked={on as boolean} disabled={!on} className="h-6 w-6 shrink-0 accent-[#2d4fc4]" />
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Notice>Check-ins are service messages. They never include marketing.</Notice>
          </div>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>When a client counts as &ldquo;at risk&rdquo;</SectionTitle>
          <label className="block">
            <span className="mb-1.5 block text-[15px] font-semibold">Before we know their rhythm</span>
            <select className={inputCls} value={riskDays} onChange={(e) => setRiskDays(Number(e.target.value))}>
              {[30, 45, 60, 90].map((d) => (
                <option key={d} value={d}>
                  After {d} days with no session or check-in answer
                </option>
              ))}
            </select>
          </label>
          <p className="mt-3 text-sm text-ink-soft">
            Once a client has had {MIN_VISITS_FOR_PATTERN} visits, we use their own rhythm instead: 1.5 times their usual gap between visits. A
            client who comes every 2 weeks is flagged sooner than one who comes every 6.
          </p>
        </Panel>
        <Panel>
          <SectionTitle>Full health check</SectionTitle>
          <label className="block">
            <span className="mb-1.5 block text-[15px] font-semibold">{healthCheckRenewal.label}</span>
            <select className={inputCls} value={renewMonths} onChange={(e) => setRenewMonths(Number(e.target.value))}>
              {healthCheckRenewal.options.map((m) => (
                <option key={m} value={m}>
                  Every {m} months
                </option>
              ))}
            </select>
          </label>
          <p className="mt-3 text-sm text-ink-soft">{healthCheckRenewal.hint}</p>
        </Panel>
      </div>

      <div className="mt-6">
        <SectionTitle>Per client</SectionTitle>
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
          {clients.map((c) => (
            <li key={c.id} className="flex items-center justify-between gap-4 px-4 py-3">
              <span>
                <span className="font-semibold">{c.name}</span>
                <span className="block text-sm text-ink-soft">{paused[c.id] ? "Check-ins paused" : "Default days"}</span>
              </span>
              <label className="flex items-center gap-2 text-sm">
                Pause
                <input
                  type="checkbox"
                  checked={!!paused[c.id]}
                  onChange={(e) => setPaused({ ...paused, [c.id]: e.target.checked })}
                  className="h-6 w-6 accent-[#2d4fc4]"
                />
              </label>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
