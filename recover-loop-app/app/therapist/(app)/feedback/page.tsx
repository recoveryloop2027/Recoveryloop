"use client";

import Link from "next/link";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import { DemoPlanSwitch, PaidTag, PlanGate } from "@/components/plan-gate";
import { Bar } from "@/components/release";
import { Notice, PageHeader, Panel, SectionTitle, Stat, StatusChip } from "@/components/ui";
import { feedbackSummary } from "@/lib/insights";
import { clients } from "@/lib/mock-data";
import { stoppedReasons } from "@/lib/mock-reports";

export default function FeedbackReport() {
  const f = feedbackSummary();
  const lapsed = clients.filter((c) => c.status === "AT_RISK");
  const topLiked = f.liked.slice(0, 3);
  const topImprove = f.improve.slice(0, 3);

  const report = (
    <div className="flex flex-col gap-6">
      <Panel className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        <Stat value={`${f.avgRating}/5`} label="Average rating" />
        <Stat value={String(f.responses)} label={`Pieces of feedback from ${f.clients} clients`} />
        <Stat value={`${Math.round(((f.dist[0].n + f.dist[1].n) / f.responses) * 100)}%`} label="Rated 4 or 5" />
        <Stat value={String(f.suggestions.length)} label="Suggestions to read" />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>
            <span className="flex items-center gap-2 text-good">
              <ThumbsUp size={19} aria-hidden /> Strengths
            </span>
          </SectionTitle>
          <p className="mb-4 text-[15px]">
            Clients most often mention: <strong>{topLiked.map((t) => t.theme.toLowerCase()).join(", ")}</strong>.
          </p>
          <ul className="flex flex-col gap-3">
            {f.liked.map((t) => (
              <li key={t.theme}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{t.theme}</span>
                  <span className="text-ink-soft">{t.n}</span>
                </div>
                <Bar value={t.n} max={f.responses} tone="good" />
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <SectionTitle>
            <span className="flex items-center gap-2 text-warn">
              <ThumbsDown size={19} aria-hidden /> Things to improve
            </span>
          </SectionTitle>
          <p className="mb-4 text-[15px]">
            Most raised: <strong>{topImprove.map((t) => t.theme.toLowerCase()).join(", ")}</strong>.
          </p>
          <ul className="flex flex-col gap-3">
            {f.improve.map((t) => (
              <li key={t.theme}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{t.theme}</span>
                  <span className="text-ink-soft">{t.n}</span>
                </div>
                <Bar value={t.n} max={f.responses} tone="warn" />
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>What clients suggest</SectionTitle>
          <ul className="flex flex-col gap-3">
            {f.suggestions.map((s) => (
              <li key={s.client + s.date} className="border-b border-line pb-3 last:border-0">
                <p className="text-[15px]">&ldquo;{s.suggestion}&rdquo;</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {s.client}, {s.date}
                </p>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <SectionTitle>What clients liked, in their words</SectionTitle>
          <ul className="flex flex-col gap-3">
            {f.comments.map((s) => (
              <li key={s.client + s.date} className="border-b border-line pb-3 last:border-0">
                <p className="text-[15px]">&ldquo;{s.comment}&rdquo;</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {s.client}, {s.date}, rated {s.rating}/5
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel>
        <span id="stopped" className="block scroll-mt-24" />
        <SectionTitle>Why clients stopped coming</SectionTitle>
        <p className="mb-4 text-sm text-ink-soft">
          After 6 weeks without a booking, the client&apos;s next check-in asks one optional question. You see the answer only if they agree to share it.
        </p>
        <ul className="flex flex-col gap-3">
          {stoppedReasons
            .filter((r) => r.clientId)
            .map((r) => (
              <li key={r.clientId} className="rounded-xl bg-mist p-3">
                <p className="font-semibold">
                  {r.client}: <span className="font-normal">{r.reason}</span>
                </p>
                {r.sharedNote && <p className="mt-1 text-[15px] text-ink-soft">&ldquo;{r.sharedNote}&rdquo;</p>}
                <p className="mt-1 text-[13px] text-ink-soft">Answered {r.date}</p>
              </li>
            ))}
        </ul>
        <div className="mt-4">
          <p className="mb-2 text-sm font-semibold">Not seen for over 6 weeks</p>
          <ul className="flex flex-col gap-2">
            {lapsed.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 text-[15px]">
                <Link href={`/therapist/clients/${c.id}/rebook`} className="font-semibold text-tape">
                  {c.name}
                </Link>
                <span className="flex items-center gap-2 text-sm text-ink-soft">
                  Last session {c.lastSession} <StatusChip status={c.status} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Panel>
    </div>
  );

  return (
    <>
      <PageHeader title="Client feedback" intro="What your clients liked, what they'd change, and why some stopped coming. Last 90 days." action={<PaidTag side="therapist" />} />
      <DemoPlanSwitch side="therapist" />
      <PlanGate
        side="therapist"
        title="Know what clients love and what to fix"
        benefits={["Your strengths and weak spots, from every client's feedback", "Every suggestion in one place", "Why clients stopped coming, when they choose to say"]}
        preview={report}
      >
        {report}
      </PlanGate>
      <div className="mt-6">
        <Notice>Themes come from the options clients tick. In production, written comments are grouped by AI and each theme links to the comments behind it.</Notice>
      </div>
    </>
  );
}
