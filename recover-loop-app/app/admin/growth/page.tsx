import { Download } from "lucide-react";
import { Bar, SpecNote } from "@/components/release";
import { Button, PageHeader, Panel, SectionTitle, Stat } from "@/components/ui";
import { funnel, revenue } from "@/lib/mock-extra";

export default function Growth() {
  const top = funnel[0].value;
  return (
    <>
      <PageHeader
        title="Revenue and funnel"
        intro="Paying therapists, and how shared passports turn readers into new members."
        action={
          <Button variant="secondary">
            <Download size={18} aria-hidden /> Export CSV
          </Button>
        }
      />
      <SpecNote ids="FD2, FD7" release="v1">In-app billing and the reader-to-member funnel from the 2027 launch. Sample figures.</SpecNote>

      <Panel className="mb-6 grid grid-cols-2 gap-6 lg:grid-cols-4">
        <Stat value={revenue.mrr} label="Monthly recurring revenue" />
        <Stat value={String(revenue.payingTherapists)} label="Paying therapists" />
        <Stat value={`${revenue.churnPct}%`} label="Monthly churn" />
        <Stat value={String(revenue.foundingMembers)} label="Founding Members (cap 25)" />
      </Panel>

      <Panel>
        <SectionTitle>Shared passport → new therapist</SectionTitle>
        <ol className="flex flex-col gap-4">
          {funnel.map((f, i) => (
            <li key={f.step}>
              <div className="mb-1 flex justify-between gap-3 text-[15px]">
                <span>
                  <span className="mr-2 text-ink-soft tabular-nums">{i + 1}</span>
                  {f.step}
                </span>
                <span className="font-semibold tabular-nums">
                  {f.value} <span className="text-sm font-normal text-ink-soft">({Math.round((f.value / top) * 100)}%)</span>
                </span>
              </div>
              <Bar value={f.value} max={top} tone={i === funnel.length - 1 ? "good" : "tape"} />
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-ink-soft">The offer is shown once per reader. No marketing email goes to readers without consent.</p>
      </Panel>
    </>
  );
}
