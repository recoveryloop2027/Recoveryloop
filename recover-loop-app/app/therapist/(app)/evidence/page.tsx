import { Download } from "lucide-react";
import { ScoreChart } from "@/components/charts";
import { Bar, SpecNote } from "@/components/release";
import { Button, PageHeader, Panel, SectionTitle, Stat } from "@/components/ui";
import { MEANINGFUL_CHANGE } from "@/copy/wording";
import { evidence as e } from "@/lib/mock-extra";

// Smallest group any evidence figure is shown for (protects privacy and avoids noisy percentages).
const MIN_GROUP_EVIDENCE = 10;

export default function Evidence() {
  return (
    <>
      <PageHeader
        title="Your evidence report"
        intro={`${e.period}. A summary you can show clients, employers or insurers.`}
        action={
          <Button variant="secondary">
            <Download size={18} aria-hidden /> Download PDF
          </Button>
        }
      />
      <SpecNote ids="IM3, IM4" release="v1">A simple monthly summary from the 2027 launch; the full quarterly report in 2028.</SpecNote>

      <Panel className="mb-6 grid grid-cols-2 gap-6 lg:grid-cols-4">
        <Stat value={String(e.activePassports)} label="Active client passports" />
        <Stat value={`${e.responsePct}%`} label="Check-ins answered" />
        <Stat
          value={`${e.betterAt8WeeksPct}%`}
          label={`Comfort up by ${MEANINGFUL_CHANGE} or more points at 8 weeks`}
          note={`${e.betterAt8WeeksClients} of ${e.clientsWith8Weeks} clients`}
        />
        <Stat value={`${e.rebookPct}%`} label="Came back within 6 weeks" note={`+${e.rebookPct - e.baselinePct} points vs your baseline`} />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>Coming back, against your own baseline</SectionTitle>
          <div className="flex flex-col gap-4">
            <div>
              <div className="mb-1 flex justify-between text-sm">
                <span>Before Recovery Loop (your imported dates)</span>
                <span className="font-semibold">{e.baselinePct}%</span>
              </div>
              <Bar value={e.baselinePct} tone="warn" />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-sm">
                <span>With check-ins</span>
                <span className="font-semibold">{e.rebookPct}%</span>
              </div>
              <Bar value={e.rebookPct} tone="good" />
            </div>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Counted from the sessions you record in Recover Loop ({e.rebookClients} clients), so it works however clients book: your website,
            Treatwell, Fresha, phone or in person. Your baseline comes from your past visit dates.
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Book again taps: <strong className="text-ink">{e.bookAgainTaps}</strong>. That shows interest only; a tap isn&apos;t counted as a
            booking.
          </p>
        </Panel>

        <Panel>
          <SectionTitle>Average self-reported comfort</SectionTitle>
          <ScoreChart
            data={e.monthly}
            height={180}
            series={[
              { key: "comfort", label: "Comfort (0–10)", color: "var(--color-series-comfort)" },
              { key: "activity", label: "Activity (0–10)", color: "var(--color-series-activity)" },
            ]}
          />
        </Panel>

        <Panel className="lg:col-span-2">
          <SectionTitle>Reach</SectionTitle>
          <p className="text-[15px]">
            Clients shared their passport <strong>{e.shares} times</strong>, and other professionals added <strong>{e.coCare} co-care notes</strong>.
          </p>
        </Panel>
      </div>

      <p className="mt-6 text-sm text-ink-soft">
        Figures are self-reported comfort, not clinical outcomes, and they don&apos;t show that the massage caused a change: people often book when
        they feel worst, so some improvement would happen anyway. &ldquo;Better&rdquo; means up by {MEANINGFUL_CHANGE} or more points on the 0 to 10
        scale. No figure is shown for fewer than {MIN_GROUP_EVIDENCE} clients. Wording reviewed by our clinical advisor.
      </p>
    </>
  );
}
