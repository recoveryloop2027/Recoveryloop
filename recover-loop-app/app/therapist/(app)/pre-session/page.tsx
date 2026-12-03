import { CircleAlert, Eye } from "lucide-react";
import { SpecNote } from "@/components/release";
import { Notice, PageHeader, Panel, Pill, SectionTitle } from "@/components/ui";
import { checkInSeries, passportOwner, sessions } from "@/lib/mock-data";

export default function PreSession() {
  const last = checkInSeries.slice(-3);
  return (
    <>
      <PageHeader title="Sam Patel, before your first visit" intro="Sam shared their passport with you ahead of Saturday's session. Everything fits on one screen." />
      <SpecNote ids="AS4" release="v1">Shows only what Sam chose to share, with the source and date of every item.</SpecNote>

      <div className="mb-6 flex items-start gap-2 rounded-xl bg-ink p-3 text-[15px] text-white">
        <Eye size={18} className="mt-0.5 shrink-0" aria-hidden />
        Shared with you (Priya Shah) by Sam Patel. Summaries and check-ins. Access ends 14 Apr 2027.
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <SectionTitle>Goals and activities</SectionTitle>
          <p className="text-[15px]">{passportOwner.goals}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {passportOwner.activities.map((a) => (
              <Pill key={a}>{a}</Pill>
            ))}
            <Pill>{passportOwner.weeklyActivity}</Pill>
          </div>
          <p className="mt-3 text-sm text-ink-soft">Added by Sam, updated 6 Sep 2026</p>
        </Panel>

        <Panel>
          <SectionTitle>Safety answers</SectionTitle>
          <Notice tone="good">No safety flags in the last 12 months.</Notice>
          <p className="mt-3 text-sm text-ink-soft">Fixed questions from the assessment, last answered 8 Nov 2026</p>
        </Panel>

        <Panel>
          <SectionTitle>Areas worked on most</SectionTitle>
          <ul className="flex flex-col gap-2 text-[15px]">
            <li className="flex justify-between gap-3"><span>Left calf</span><span className="text-ink-soft">4 of 4 sessions, latest: high tension</span></li>
            <li className="flex justify-between gap-3"><span>Left hamstring</span><span className="text-ink-soft">1 session, moderate</span></li>
            <li className="flex justify-between gap-3"><span>Lower back</span><span className="text-ink-soft">1 session, moderate</span></li>
          </ul>
        </Panel>

        <Panel>
          <SectionTitle>Latest check-ins</SectionTitle>
          <ul className="flex flex-col gap-2 text-[15px]">
            {last.map((c) => (
              <li key={c.date} className="flex justify-between gap-3">
                <span>{c.date}</span>
                <span className="text-ink-soft">Comfort {c.comfort}/10 · activity {c.activity}/10</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm font-semibold text-good">Comfort trending up</p>
        </Panel>
      </div>

      <div className="mt-6">
        <SectionTitle>Last sessions</SectionTitle>
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
          {sessions.slice(0, 3).map((s) => (
            <li key={s.id} className="p-4">
              <p className="text-sm text-ink-soft">
                {s.date} · Recorded by {s.therapist}
              </p>
              <p className="mt-1 text-[15px]">{s.summary}</p>
              <p className="mt-1 text-sm text-ink-soft">Home care: {s.advice}</p>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 flex items-start gap-2 text-sm text-ink-soft">
        <CircleAlert size={16} className="mt-0.5 shrink-0" aria-hidden />
        Maya Okafor&apos;s private notes are never shared. Sam can end your access at any time.
      </p>
    </>
  );
}
