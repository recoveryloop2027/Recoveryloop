import { Bar, SpecNote } from "@/components/release";
import { PageHeader, Panel, Stat } from "@/components/ui";
import { insights } from "@/lib/mock-extra";

export default function Insights() {
  const total = insights.reduce((a, g) => a + g.people, 0);
  return (
    <>
      <PageHeader title="Anonymised outcome insights" intro="Opt-in figures on self-reported comfort and check-in engagement, for public reports, professional bodies and research partners." />
      <SpecNote ids="IM7" release="Later">First public report only once there are 500+ check-in series; 2029 at the earliest.</SpecNote>

      <Panel className="mb-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
        <Stat value={String(total)} label="People who opted in to research use" />
        <Stat value="612" label="Completed check-in series" />
        <Stat value="20" label="Smallest group we report" />
      </Panel>

      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
        {insights.map((g) => (
          <li key={g.group} className="grid gap-3 p-4 sm:grid-cols-[10rem_1fr_1fr] sm:items-center">
            <div>
              <p className="font-semibold">{g.group}</p>
              <p className="text-sm text-ink-soft">{g.people} people</p>
            </div>
            {g.better === null || g.response === null ? (
              <p className="text-sm text-ink-soft sm:col-span-2">Hidden: fewer than 20 people.</p>
            ) : (
              <>
                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>Better comfort at 8 weeks</span>
                    <span className="font-semibold">{g.better}%</span>
                  </div>
                  <Bar value={g.better} tone="good" />
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>Check-ins answered</span>
                    <span className="font-semibold">{g.response}%</span>
                  </div>
                  <Bar value={g.response} />
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-soft">
        Self-reported comfort, not clinical outcomes. Individual records are never sold, even with names removed. Anonymisation method is set out in the DPIA.
      </p>
    </>
  );
}
