import { Eye } from "lucide-react";
import { BodyMap, TensionLegend } from "@/components/body-map/body-map";
import { tensionFills } from "@/lib/body-colors";
import { ScoreChart } from "@/components/charts";
import { SessionTimeline } from "@/components/passport";
import { PublicFrame } from "@/components/public-frame";
import { ReleaseTag } from "@/components/release";
import { brand } from "@/config/brand";
import { ButtonLink, Panel, Pill, SectionTitle } from "@/components/ui";
import { wellnessDisclaimer } from "@/copy/wording";
import { checkInSeries, passportOwner, sessions } from "@/lib/mock-data";

export default function SharedPassport() {
  return (
    <PublicFrame width="max-w-4xl">
      <div className="mb-6 flex flex-col gap-3 rounded-2xl bg-ink p-4 text-white sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-[15px]">
          <Eye size={18} className="mt-0.5 shrink-0" aria-hidden />
          <span>
            Shared by <strong>Sam Patel</strong> with you (Dr Lucy Ward, Physio). Read-only, access ends <strong>2 Dec 2026</strong>.
          </span>
        </p>
      </div>

      <h1 className="text-[30px] font-semibold">Sam Patel&apos;s Recovery Passport</h1>
      <div className="mt-2 mb-6 flex flex-wrap gap-2">
        {passportOwner.activities.map((a) => (
          <Pill key={a}>{a}</Pill>
        ))}
        <Pill>{passportOwner.weeklyActivity}</Pill>
      </div>
      <p className="mb-6 max-w-2xl text-ink-soft">Goal: {passportOwner.goals}</p>

      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>Latest session, 8 Nov</SectionTitle>
          <BodyMap fills={tensionFills(sessions[0].spots)} initialView="back" className="h-[360px]" />
          <div className="mt-3">
            <TensionLegend />
          </div>
        </Panel>
        <Panel>
          <SectionTitle>Check-in scores</SectionTitle>
          <ScoreChart
            data={checkInSeries}
            series={[
              { key: "comfort", label: "Comfort (0–10)", color: "var(--color-series-comfort)" },
              { key: "activity", label: "Activity (0–10)", color: "var(--color-series-activity)" },
            ]}
          />
        </Panel>
      </div>

      <SectionTitle>Session summaries</SectionTitle>
      <SessionTimeline items={sessions} />

      <Panel className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex flex-wrap items-center gap-2 font-semibold">
            Working with Sam too? <ReleaseTag release="v1" />
          </p>
          <p className="text-[15px] text-ink-soft">Add your own note to Sam&apos;s passport with a free professional account.</p>
        </div>
        <ButtonLink href="/share/demo/note" variant="secondary">
          Add a co-care note
        </ButtonLink>
      </Panel>

      {/* FD7: shown once per reader, never covers the passport */}
      <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-dashed border-line p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px]">
          <span className="font-semibold">Use {brand.name} with your own clients.</span>{" "}
          <span className="text-ink-soft">Voice notes, check-ins and passports. 30-day free trial.</span>
        </p>
        <ButtonLink href="/therapist/onboarding" variant="ghost" className="shrink-0">
          Start a free trial
        </ButtonLink>
      </div>
      <p className="mt-6 text-sm text-ink-soft">{wellnessDisclaimer} Every view is recorded and visible to Sam.</p>
    </PublicFrame>
  );
}
