import { ScoreChart } from "@/components/charts";
import { PageHeader, Panel, SectionTitle, Stat } from "@/components/ui";
import { checkInSeries } from "@/lib/mock-data";

export default function Progress() {
  const first = checkInSeries[0];
  const last = checkInSeries[checkInSeries.length - 1];
  return (
    <>
      <PageHeader title="My progress" intro="Your check-in answers over time. Higher is better for both." />
      <Panel className="mb-6 grid grid-cols-2 gap-6">
        <Stat value={`${last.comfort}/10`} label="Comfort at your latest check-in" note={`Up from ${first.comfort} in September`} />
        <Stat value={`${last.activity}/10`} label="Usual activity at your latest check-in" note={`Up from ${first.activity} in September`} />
      </Panel>
      <Panel className="mb-6">
        <SectionTitle>Comfort and activity</SectionTitle>
        <ScoreChart
          data={checkInSeries}
          series={[
            { key: "comfort", label: "Comfort (0–10)", color: "var(--color-series-comfort)" },
            { key: "activity", label: "Activity (0–10)", color: "var(--color-series-activity)" },
          ]}
          height={260}
        />
      </Panel>
      <Panel>
        <SectionTitle>All check-ins</SectionTitle>
        <table className="w-full text-left text-[15px]">
          <thead className="text-sm text-ink-soft">
            <tr className="border-b border-line">
              <th className="py-2 font-semibold">Date</th>
              <th className="py-2 font-semibold">Comfort</th>
              <th className="py-2 font-semibold">Activity</th>
            </tr>
          </thead>
          <tbody>
            {[...checkInSeries].reverse().map((r) => (
              <tr key={r.date} className="border-b border-line last:border-0">
                <td className="py-2.5">{r.date}</td>
                <td className="py-2.5">{r.comfort}</td>
                <td className="py-2.5">{r.activity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
