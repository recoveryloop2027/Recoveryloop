"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageSquareText, Search } from "lucide-react";
import { ReleaseTag } from "@/components/release";
import { ButtonLink, PageHeader, Panel, Stat, StatusChip, TrendMark, cx, inputCls } from "@/components/ui";
import { AT_RISK_DEFAULT_DAYS, MIN_VISITS_FOR_PATTERN, returnWindow } from "@/lib/insights";
import { clients, dashboardStats, therapist, type ClientStatus } from "@/lib/mock-data";

/** "Usually every 21 days" once we know the client's rhythm, otherwise how the default applies. */
function rhythm(gaps: number[]) {
  const w = returnWindow(gaps);
  return w.basis === "pattern" ? `Usually every ${w.usualGap} days` : `New client: ${w.days}-day default`;
}

const filters: { id: ClientStatus | "ALL"; label: string }[] = [
  { id: "ALL", label: "All clients" },
  { id: "AT_RISK", label: "At risk" },
  { id: "FOLLOW_UP", label: "Needs follow-up" },
  { id: "IMPROVING", label: "Improving" },
];

export default function TherapistDashboard() {
  const [filter, setFilter] = useState<ClientStatus | "ALL">("ALL");
  const [q, setQ] = useState("");
  const list = clients.filter(
    (c) => (filter === "ALL" || c.status === filter) && c.name.toLowerCase().includes(q.toLowerCase()),
  );
  const count = (id: ClientStatus) => clients.filter((c) => c.status === id).length;

  return (
    <>
      <PageHeader
        title={`Good morning, ${therapist.firstName}`}
        intro={`${count("AT_RISK")} clients may not come back, and ${count("FOLLOW_UP")} could do with a follow-up.`}
        action={
          <div className="hidden lg:block">
            <ButtonLink href="/therapist/sessions/new">New session</ButtonLink>
          </div>
        }
      />

      <Panel className="mb-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
        <Stat
          value={`${dashboardStats.rebookingThisMonth}%`}
          label="Clients who came back within 6 weeks"
          note={`+${dashboardStats.rebookingThisMonth - dashboardStats.rebookingPrev3} points vs your baseline of ${dashboardStats.rebookingPrev3}%`}
        />
        <Stat value={`${dashboardStats.checkInResponse}%`} label="Check-ins answered" />
        <Stat value={String(dashboardStats.approvedThisWeek)} label="Session notes approved this week" />
      </Panel>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="-mx-4 flex gap-2 no-scrollbar overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter clients">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cx(
                "min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold",
                filter === f.id ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink-soft",
              )}
            >
              {f.label}
              {f.id !== "ALL" && <span className="ml-1.5 opacity-70">{count(f.id)}</span>}
            </button>
          ))}
        </div>
        <label className="relative sm:w-64">
          <span className="sr-only">Search clients</span>
          <Search size={18} className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input className={cx(inputCls, "pl-10")} placeholder="Search clients" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
        {list.map((c) => (
          <li key={c.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-6">
            <Link href={`/therapist/clients/${c.id}`} className="min-w-0 flex-1 group">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[17px] font-semibold group-hover:text-tape">{c.name}</span>
                <StatusChip status={c.status} />
              </div>
              <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
                <span>Last session {c.lastSession} ({c.daysSince} days ago)</span>
                <span>{rhythm(c.gaps)}</span>
                <span>Check-in: {c.lastCheckIn}</span>
                <TrendMark trend={c.trend} />
              </div>
            </Link>
            {c.status !== "IMPROVING" && (
              <ButtonLink href={`/therapist/clients/${c.id}/rebook`} variant="secondary" className="min-h-10 text-sm">
                <MessageSquareText size={17} aria-hidden /> Send rebooking message
              </ButtonLink>
            )}
          </li>
        ))}
        {list.length === 0 && <li className="p-6 text-ink-soft">No clients match. Try another filter.</li>}
      </ul>
      <p className="mt-3 text-sm text-ink-soft">
        &ldquo;At risk&rdquo; means no session and no check-in answer for longer than usual for that client: 1.5 times their usual gap once
        they&apos;ve had {MIN_VISITS_FOR_PATTERN} visits, and {AT_RISK_DEFAULT_DAYS} days before that.{" "}
        <Link href="/therapist/check-ins" className="font-semibold text-tape">
          Change the default
        </Link>
        . Coming back is counted from the sessions you record, however the client booked.
      </p>

      <Panel className="mt-8">
        <h2 className="text-lg font-semibold">Coming in 2027</h2>
        <p className="mt-1 mb-4 text-sm text-ink-soft">Planned for the public launch. Not part of the pilot. Tap one to preview it.</p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {[
            ["Evidence report", "A summary you can show clients and employers: check-in response, comfort change and rebooking against your baseline.", "/therapist/evidence"],
            ["Co-care notes", "A physio or trainer your client shares with can add a short note, with the client's consent.", "/therapist/co-care"],
            ["Text-message follow-ups", "Clients choose email or text. No health details in the message itself.", "/therapist/check-ins"],
          ].map(([title, body, href]) => (
            <li key={title}>
              <Link href={href} className="block h-full rounded-xl border border-dashed border-line p-3 hover:border-tape">
                <ReleaseTag release="v1" />
                <p className="mt-2 font-semibold">{title}</p>
                <p className="mt-1 text-sm text-ink-soft">{body}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/therapist/more" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-tape">
          See all tools, including 2028 and later
        </Link>
      </Panel>
    </>
  );
}
