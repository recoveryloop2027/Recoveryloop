import { GroupRule, MIN_GROUP } from "@/components/group-figures";
import { Bar, SpecNote } from "@/components/release";
import { PageHeader, Panel } from "@/components/ui";
import { occupationSeries } from "@/lib/mock-extra";

export default function Series() {
  return (
    <>
      <PageHeader title="Short video series for your workforce" intro="Self-massage and mobility for physical jobs, checked by our clinical advisor. They support the on-site days; they don't replace them." />
      <SpecNote ids="LE4" release="v2">Occupation series from 2028.</SpecNote>

      <ul className="grid gap-4 sm:grid-cols-2">
        {occupationSeries.map((s) => (
          <li key={s.title}>
            <Panel className="h-full">
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <p className="mt-1 text-sm text-ink-soft">{s.modules} short videos</p>
              <div className="mt-4">
                {s.uptake > 0 ? (
                  <>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>Workers who watched at least one</span>
                      <span className="font-semibold">{s.uptake}%</span>
                    </div>
                    <Bar value={s.uptake} />
                  </>
                ) : (
                  <p className="text-sm text-ink-soft">Not in your programme yet, or fewer than {MIN_GROUP} viewers.</p>
                )}
              </div>
            </Panel>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <GroupRule />
      </div>
    </>
  );
}
