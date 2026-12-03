import Link from "next/link";
import { Download } from "lucide-react";
import { AreasPanel, GroupRule } from "@/components/group-figures";
import { Bar, SpecNote } from "@/components/release";
import { Button, PageHeader, Panel, SectionTitle, Stat } from "@/components/ui";
import { employer as e, invoices, onsiteDays } from "@/lib/mock-extra";

export default function EmployerDashboard() {
  const maxJoined = e.weekly[e.weekly.length - 1].joined;
  return (
    <>
      <PageHeader
        title={e.name}
        intro={`${e.programme}, ${e.site}. Week ${e.week} of 12.`}
        action={
          <Button variant="secondary">
            <Download size={18} aria-hidden /> Export PDF for the board
          </Button>
        }
      />
      <SpecNote ids="EM3" release="v2">Self-serve dashboard from 2028, updated weekly. In 2027 the same figures come as a report.</SpecNote>

      <Panel className="mb-6 grid grid-cols-2 gap-6 lg:grid-cols-4">
        <Stat value={`${e.joined}`} label={`Workers joined, of ${e.workers}`} />
        <Stat value={`${e.attendance}%`} label="Places used on on-site days" />
        <Stat value={`${e.satisfaction} / 5`} label="Average satisfaction" />
        <Stat value={`${e.comfort.baseline} → ${e.comfort.week6}`} label="Group comfort, baseline to week 6 (0–10)" />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>Sign-ups by week</SectionTitle>
          <ul className="flex flex-col gap-3">
            {e.weekly.map((w) => (
              <li key={w.week} className="grid grid-cols-[3.5rem_1fr_2.5rem] items-center gap-3 text-sm">
                <span>{w.week}</span>
                <Bar value={w.joined} max={maxJoined} />
                <span className="text-right font-semibold tabular-nums">{w.joined}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <AreasPanel />

        <Panel>
          <SectionTitle action={<Link href="/employer/roster" className="text-sm font-semibold text-tape">See all</Link>}>Next on-site day</SectionTitle>
          <p className="font-semibold">{onsiteDays[1].date}</p>
          <p className="text-sm text-ink-soft">
            {onsiteDays[1].place} · {onsiteDays[1].booked} of {onsiteDays[1].slots} slots booked
          </p>
        </Panel>

        <Panel>
          <SectionTitle>Invoices</SectionTitle>
          {invoices.map((i) => (
            <div key={i.id} className="flex flex-wrap items-center justify-between gap-2 text-[15px]">
              <span>
                {i.id} · {i.item}
              </span>
              <span className="font-semibold">
                {i.amount} <span className="text-sm font-normal text-good">{i.status}</span>
              </span>
            </div>
          ))}
        </Panel>
      </div>

      <div className="mt-6">
        <GroupRule />
      </div>
    </>
  );
}
