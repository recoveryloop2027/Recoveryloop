"use client";

import { useState } from "react";
import { Activity, CircleCheck, Unplug } from "lucide-react";
import { Chips, Scale } from "@/components/forms";
import { Bar, SpecNote } from "@/components/release";
import { Button, Field, PageHeader, Panel, SectionTitle, cx, inputCls } from "@/components/ui";
import { activityQuestion, activityScaleEnds, comfortQuestion, comfortScaleEnds } from "@/copy/wording";

const load = [
  { week: "13 Oct", km: 32, sessions: 4 },
  { week: "20 Oct", km: 41, sessions: 5 },
  { week: "27 Oct", km: 28, sessions: 3 },
  { week: "3 Nov", km: 44, sessions: 5 },
  { week: "10 Nov", km: 36, sessions: 4 },
];
const myLogs = [
  { date: "14 Nov", comfort: 7, note: "Long run felt OK. Calf a bit tight at the end." },
  { date: "12 Nov", comfort: 8, note: "Rest day. Did the stretches." },
];

export default function LogPage() {
  const [comfort, setComfort] = useState<number | null>(null);
  const [activity, setActivity] = useState<number | null>(null);
  const [areas, setAreas] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [connected, setConnected] = useState(true);

  return (
    <>
      <PageHeader title="Log how you feel" intro="Add your own check-in any time, between your therapist's follow-ups." />
      <SpecNote ids="TK5, TK6" release="Later">Part of Premium from 2029.</SpecNote>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Panel>
          {saved ? (
            <div className="py-6 text-center">
              <CircleCheck size={40} className="mx-auto text-good" aria-hidden />
              <p className="mt-3 text-lg font-semibold">Saved to your passport</p>
              <p className="mt-1 text-ink-soft">Marked &ldquo;added by you&rdquo;. Maya only sees it if you share it.</p>
              <Button variant="secondary" className="mt-5" onClick={() => setSaved(false)}>
                Log another
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <Scale label={comfortQuestion} ends={comfortScaleEnds} value={comfort} onChange={setComfort} />
              <Scale label={activityQuestion} ends={activityScaleEnds} value={activity} onChange={setActivity} />
              <Chips label="Where do you notice it?" options={["Left calf", "Right calf", "Left hamstring", "Lower back", "Shoulders"]} value={areas} onChange={setAreas} />
              <Field label="Training or work this week (optional)">
                <textarea className={cx(inputCls, "min-h-24 py-3")} placeholder="For example: 3 runs, one long one on Sunday" />
              </Field>
              <Button disabled={comfort === null} onClick={() => setSaved(true)}>
                Save my check-in
              </Button>
            </div>
          )}
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel>
            <SectionTitle>Added by you</SectionTitle>
            <ul className="flex flex-col gap-3">
              {myLogs.map((l) => (
                <li key={l.date} className="rounded-xl bg-mist p-3">
                  <p className="text-sm text-ink-soft">
                    {l.date} · comfort {l.comfort}/10
                  </p>
                  <p className="mt-1 text-[15px]">{l.note}</p>
                </li>
              ))}
            </ul>
            <label className="mt-4 flex items-center gap-3 text-[15px]">
              <input type="checkbox" defaultChecked className="h-5 w-5 accent-[#2d4fc4]" /> Weekly reminder on Sunday evening
            </label>
          </Panel>

          <Panel>
            <div id="activity" className="scroll-mt-24">
              <SectionTitle
                action={
                  connected && (
                    <button type="button" onClick={() => setConnected(false)} className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-risk">
                      <Unplug size={16} aria-hidden /> Disconnect
                    </button>
                  )
                }
              >
                Activity sync
              </SectionTitle>
            </div>
            {connected ? (
              <>
                <p className="-mt-1 mb-4 text-sm text-ink-soft">From Apple Health: weekly running distance only. Read-only.</p>
                <ul className="flex flex-col gap-3">
                  {load.map((w) => (
                    <li key={w.week}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span>Week of {w.week}</span>
                        <span className="font-semibold tabular-nums">{w.km} km</span>
                      </div>
                      <Bar value={w.km} max={50} />
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-ink-soft">Shown next to how you feel. We never make suggestions from this data.</p>
              </>
            ) : (
              <div className="flex flex-col gap-3">
                <p className="text-sm text-ink-soft">Disconnected. Your synced activity has been deleted.</p>
                <Button variant="secondary" onClick={() => setConnected(true)}>
                  <Activity size={18} aria-hidden /> Connect Apple Health or Google Health Connect
                </Button>
              </div>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}
