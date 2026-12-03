"use client";

import { CircleAlert, MessagesSquare, StretchHorizontal } from "lucide-react";
import { BodyMap, FrequencyLegend } from "@/components/body-map/body-map";
import { ScoreChart } from "@/components/charts";
import { DemoPlanSwitch, PaidTag, PlanGate } from "@/components/plan-gate";
import { Bar, SpecNote } from "@/components/release";
import { ButtonLink, Notice, PageHeader, Panel, Pill, SectionTitle, Stat } from "@/components/ui";
import { wellnessDisclaimer } from "@/copy/wording";
import { frequencyColors } from "@/lib/body-colors";
import { MIN_PER_GROUP, behaviour, regionPatterns, regionTimeline } from "@/lib/insights";
import { passportOwner, sessions } from "@/lib/mock-data";
import { stretches } from "@/lib/mock-reports";
import type { SpotKey } from "@/lib/regions";

function frequencyFills() {
  const counts: Partial<Record<SpotKey, number>> = {};
  sessions.forEach((s) => Object.keys(s.spots).forEach((k) => (counts[k as SpotKey] = (counts[k as SpotKey] ?? 0) + 1)));
  const out: Partial<Record<SpotKey, string>> = {};
  for (const [k, n] of Object.entries(counts)) out[k as SpotKey] = frequencyColors[Math.min(4, n!)];
  return out;
}

export default function BodyReport() {
  const b = behaviour();
  const areas = regionPatterns();
  const top = areas[0];
  const timeline = regionTimeline(top.region);
  const comfortSeries = [...sessions].reverse().map((s) => ({
    date: s.date.replace(/ \d{4}$/, ""),
    before: s.before.comfort,
    after: s.after?.comfort ?? s.before.comfort,
  }));
  const topRegions = areas.slice(0, 4).map((a) => a.region);
  const matched = stretches.filter((s) => topRegions.includes(s.region));
  const latest = sessions[0];

  const report = (
    <div className="flex flex-col gap-6">
      <Panel className="border-tape">
        <SectionTitle>Your summary</SectionTitle>
        <p className="text-[16px] leading-relaxed">
          Across {sessions.length} sessions since September, your <strong>{top.label.toLowerCase()}</strong> has needed the most work, and it&apos;s
          usually tighter on the <strong>{top.leaning}</strong>. Your comfort at check-ins has gone from 5 to 8.
          {b.homeCarePatternReady && (
            <>
              {" "}
              It tends to be higher after weeks when you kept up your home care ({b.comfortWhenFollowed} vs {b.comfortWhenNot}).
            </>
          )}
        </p>
      </Panel>

      <Panel className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        <Stat value={`+${b.avgLift}`} label="Comfort gain straight after a session, on average" />
        <Stat value={`${b.homeCarePct}%`} label="Check-ins where you did all your home care" />
        <Stat value={`${b.avgGapDays} days`} label="Your usual gap between sessions" />
        <Stat value={`${areas.length}`} label="Body areas worked on so far" />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>Where you hold tension</SectionTitle>
          <BodyMap fills={frequencyFills()} initialView="back" className="h-[320px]" />
          <div className="mt-3">
            <FrequencyLegend />
          </div>
        </Panel>
        <Panel>
          <SectionTitle>Your areas, most worked first</SectionTitle>
          <ul className="flex flex-col gap-3">
            {areas.map((a) => (
              <li key={a.region}>
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-[15px]">
                  <span className="font-semibold">{a.label}</span>
                  <span className="text-sm text-ink-soft">
                    {a.times} of {sessions.length} sessions
                    {a.leaning !== "even" ? `, tighter on the ${a.leaning}` : ""}
                  </span>
                </div>
                <Bar value={a.times} max={sessions.length} />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-soft">
            Left vs right is how tight each side felt to your therapist&apos;s hands. A difference is common in runners and is not a measure of injury.
          </p>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>Comfort before and after each session</SectionTitle>
          <ScoreChart
            data={comfortSeries}
            series={[
              { key: "before", label: "Before (0–10)", color: "var(--color-series-activity)" },
              { key: "after", label: "After (0–10)", color: "var(--color-series-comfort)" },
            ]}
          />
        </Panel>
        <Panel>
          <SectionTitle>{top.label}: tension at each session</SectionTitle>
          <ScoreChart data={timeline} series={[{ key: "tension", label: "Tension (0–3)", color: "var(--color-series-comfort)" }]} max={3} />
          <p className="mt-2 text-sm text-ink-soft">0 none, 1 light, 2 moderate, 3 high. It rose again after your 16k in November.</p>
        </Panel>
      </div>

      <Panel>
        <SectionTitle>What may help you</SectionTitle>
        <ul className="list-disc pl-5 text-[15px] leading-relaxed">
          {b.homeCarePatternReady ? (
            <li>
              Keeping up your home care: comfort {b.comfortWhenFollowed} at check-ins, against {b.comfortWhenNot} when you skipped some.
            </li>
          ) : (
            <li className="text-ink-soft">
              Home care: not enough check-ins yet to see a pattern. We need at least {MIN_PER_GROUP} weeks when you kept it up and{" "}
              {MIN_PER_GROUP} when you didn&apos;t (so far {b.followedN} and {b.notFollowedN}).
            </li>
          )}
          <li>Sessions about 3 weeks apart. Comfort was higher straight after every one of them.</li>
          <li>An easy run before a long one. You said &ldquo;easy run felt fine&rdquo; after doing this in November.</li>
        </ul>
        <p className="mt-3 text-sm text-ink-soft">
          These are patterns in your own answers, not proof of cause. Talk them through with your therapist.
        </p>
      </Panel>

      <Panel>
        <span id="stretches" className="block scroll-mt-24" />
        <SectionTitle>
          <span className="flex items-center gap-2">
            <StretchHorizontal size={19} aria-hidden /> Stretches for your areas
          </span>
        </SectionTitle>
        <Notice>
          <strong>From {latest.therapist.split(" ")[0]}, your therapist, first:</strong> {latest.advice}
        </Notice>
        <p className="mt-4 mb-3 text-sm text-ink-soft">
          Gentle extras matched to the areas above, reviewed by our clinical advisor. Stretch to a mild pull, never pain.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {matched.map((s) => (
            <li key={s.id} className="rounded-xl border border-line p-4">
              <p className="font-semibold">{s.name}</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <Pill>{areas.find((a) => a.region === s.region)?.label}</Pill>
                <Pill>{s.hold}</Pill>
              </div>
              <ol className="mt-2 list-decimal pl-5 text-[15px]">
                {s.steps.map((st) => (
                  <li key={st}>{st}</li>
                ))}
              </ol>
              <p className="mt-2 flex items-start gap-1.5 text-sm text-warn">
                <CircleAlert size={15} className="mt-0.5 shrink-0" aria-hidden /> Skip it if: {s.avoidIf.charAt(0).toLowerCase() + s.avoidIf.slice(1)}
              </p>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-semibold">Want to go further?</p>
          <p className="text-sm text-ink-soft">Ask questions about your history and get answers from your own records.</p>
        </div>
        <ButtonLink href="/client/ask">
          <MessagesSquare size={18} aria-hidden /> Ask about my history
        </ButtonLink>
      </Panel>
    </div>
  );

  return (
    <>
      <PageHeader
        title="My body report"
        intro={`What your sessions and check-ins say about your body, ${passportOwner.firstName}. Updated after every session.`}
        action={<PaidTag side="client" />}
      />
      <SpecNote ids="LE6" release="Later">Premium, from 2029.</SpecNote>
      <DemoPlanSwitch side="client" />
      <PlanGate
        side="client"
        title="Understand your body from your own history"
        benefits={["Which areas keep coming back, and left vs right", "What helps you most, from your own check-ins", "Stretches matched to your areas", "Ask questions about your history any time"]}
        preview={report}
      >
        {report}
      </PlanGate>
      <p className="mt-6 text-sm text-ink-soft">{wellnessDisclaimer} If something feels wrong, stop and speak to your therapist or GP.</p>
    </>
  );
}
