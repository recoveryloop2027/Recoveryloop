import { CircleCheck, Download } from "lucide-react";
import { TargetBars } from "@/components/charts";
import { Button, PageHeader, Panel, SectionTitle, Stat } from "@/components/ui";
import { pilotRebook, pilotTargets, pilotTherapists, pilotWeeks } from "@/lib/mock-data";

const goals = [
  { key: "voicePct", label: "Sessions with a voice note", target: pilotTargets.voicePct },
  { key: "consentPct", label: "Clients who gave consent", target: pilotTargets.consentPct },
  { key: "responsePct", label: "Check-ins answered", target: pilotTargets.responsePct },
] as const;

export default function Metrics() {
  const latest = pilotWeeks[pilotWeeks.length - 1];
  const uplift = pilotRebook.pilot - pilotRebook.baseline;
  return (
    <>
      <PageHeader
        title="Pilot metrics"
        intro="Week 4 of 6, all therapists. No session content is used in these numbers."
        action={
          <Button variant="secondary">
            <Download size={18} aria-hidden /> Download CSV
          </Button>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {goals.map((g) => {
          const v = latest[g.key];
          return (
            <Panel key={g.key}>
              <Stat value={`${v}%`} label={g.label} />
              <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-good">
                {v >= g.target && <CircleCheck size={15} aria-hidden />}
                {v >= g.target ? `Above the ${g.target}% target` : `Target ${g.target}%`}
              </p>
            </Panel>
          );
        })}
        <Panel>
          <Stat value={`+${uplift} pts`} label={`Rebooking within 6 weeks (${pilotRebook.baseline}% before, ${pilotRebook.pilot}% now)`} />
          <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-good">
            <CircleCheck size={15} aria-hidden /> Above the +{pilotTargets.rebookUpliftPts} pts target
          </p>
        </Panel>
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        {goals.map((g) => (
          <Panel key={g.key}>
            <SectionTitle>{g.label}</SectionTitle>
            <TargetBars data={pilotWeeks.map((w) => ({ week: w.week, value: w[g.key] }))} target={g.target} label={g.label} />
          </Panel>
        ))}
      </div>

      <Panel className="mb-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
        <Stat value={String(pilotWeeks.reduce((a, w) => a + w.sessions, 0))} label="Sessions recorded" />
        <Stat value={String(pilotWeeks.reduce((a, w) => a + w.shares, 0))} label="Passports shared" />
        <Stat value="12" label="Shares viewed (8 physio, 3 PT, 1 coach)" />
        <Stat value={String(pilotWeeks.reduce((a, w) => a + w.redFlags, 0))} label="Safety alerts raised" />
      </Panel>

      <SectionTitle>By therapist</SectionTitle>
      <Panel className="no-scrollbar overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-[15px]">
          <thead className="text-sm text-ink-soft">
            <tr className="border-b border-line">
              <th className="py-2 pr-3 font-semibold">Therapist</th>
              <th className="py-2 pr-3 text-right font-semibold">Sessions</th>
              <th className="py-2 pr-3 text-right font-semibold">Voice notes</th>
              <th className="py-2 pr-3 text-right font-semibold">Avg AI edit</th>
              <th className="py-2 pr-3 text-right font-semibold">Submit to approve</th>
              <th className="py-2 text-right font-semibold">Check-ins answered</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {pilotTherapists.map((t) => (
              <tr key={t.name} className="border-b border-line last:border-0">
                <td className="py-3 pr-3 font-medium">{t.name}</td>
                <td className="py-3 pr-3 text-right">{t.sessions}</td>
                <td className="py-3 pr-3 text-right">{t.voicePct}%</td>
                <td className="py-3 pr-3 text-right">{t.avgEdit}%</td>
                <td className="py-3 pr-3 text-right">{t.approveMins} min</td>
                <td className="py-3 text-right">{t.responsePct}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
