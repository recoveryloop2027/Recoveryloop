"use client";

import Link from "next/link";
import { useState } from "react";
import { FileBarChart, Lock, MessageSquareText, Mic } from "lucide-react";
import { PaidTag } from "@/components/plan-gate";
import { BodyMap, FrequencyLegend } from "@/components/body-map/body-map";
import { frequencyColors } from "@/lib/body-colors";
import { ScoreChart } from "@/components/charts";
import { RecoveryStory, StorySummary } from "@/components/history";
import { LoopStrip } from "@/components/loop-strip";
import { ButtonLink, Panel, Pill, SectionTitle, StatusChip, TrendMark } from "@/components/ui";
import { checkInSeries, clients, passportOwner, sessions, aiDraft } from "@/lib/mock-data";
import type { SpotKey } from "@/lib/regions";

function frequencyFills() {
  const counts: Partial<Record<SpotKey, number>> = {};
  sessions.forEach((s) => Object.keys(s.spots).forEach((k) => (counts[k as SpotKey] = (counts[k as SpotKey] ?? 0) + 1)));
  const out: Partial<Record<SpotKey, string>> = {};
  for (const [k, n] of Object.entries(counts)) out[k as SpotKey] = frequencyColors[Math.min(4, n!)];
  return out;
}

export default function ClientDetail() {
  const c = clients[0];
  const [openPrivate, setOpenPrivate] = useState<string | null>("s4");

  return (
    <>
      <Link href="/therapist" className="inline-flex min-h-11 items-center text-sm font-semibold text-tape">
        All clients
      </Link>
      <header className="mt-1 mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[30px] leading-tight font-semibold">{c.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <StatusChip status={c.status} />
            <TrendMark trend={c.trend} />
            {passportOwner.activities.map((a) => (
              <Pill key={a}>{a}</Pill>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href={`/therapist/clients/${c.id}/report`} variant="secondary">
            <FileBarChart size={18} aria-hidden /> Client report <PaidTag side="therapist" />
          </ButtonLink>
          <ButtonLink href={`/therapist/clients/${c.id}/rebook`} variant="secondary">
            <MessageSquareText size={18} aria-hidden /> Rebooking message
          </ButtonLink>
          <ButtonLink href="/therapist/sessions/new">
            <Mic size={18} aria-hidden /> New session
          </ButtonLink>
        </div>
      </header>

      <Panel className="mb-6">
        <SectionTitle>Where Sam is in the loop</SectionTitle>
        <p className="mb-5 text-sm text-ink-soft">Last session 8 Nov. Day 3 check-in answered (comfort 8). Day 10 check-in due 18 Nov.</p>
        <LoopStrip current={1} compact />
      </Panel>

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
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
        <Panel>
          <SectionTitle>Areas worked on since September</SectionTitle>
          <BodyMap fills={frequencyFills()} initialView="back" className="h-[340px]" />
          <div className="mt-3">
            <FrequencyLegend />
          </div>
        </Panel>
      </div>

      <SectionTitle>Sessions</SectionTitle>
      <p className="mb-4 text-sm text-ink-soft">
        Each session from start to finish: what Sam said before, your record, how it felt straight after, and the follow-ups you chose.
      </p>
      <div className="mb-5">
        <StorySummary viewer="therapist" />
      </div>
      <RecoveryStory
        viewer="therapist"
        renderFooter={(s) => (
          <div className="mt-3 border-t border-line pt-2">
            <button
              className="flex min-h-11 items-center gap-1.5 text-sm font-semibold text-tape"
              onClick={() => setOpenPrivate(openPrivate === s.id ? null : s.id)}
            >
              <Lock size={15} aria-hidden /> {openPrivate === s.id ? "Hide" : "Show"} private note (only you see this)
            </button>
            {openPrivate === s.id && (
              <p className="mt-1 rounded-xl bg-mist p-3 text-sm text-ink-soft">{s.id === "s4" ? aiDraft.observations : "Private observations for this session."}</p>
            )}
          </div>
        )}
      />
    </>
  );
}
