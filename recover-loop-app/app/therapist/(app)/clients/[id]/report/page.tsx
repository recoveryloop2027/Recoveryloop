"use client";

import Link from "next/link";
import { CalendarClock, HeartHandshake, Lightbulb, MessageCircleHeart, ShieldCheck } from "lucide-react";
import { DemoPlanSwitch, PaidTag, PlanGate } from "@/components/plan-gate";
import { Bar } from "@/components/release";
import { Notice, Panel, Pill, SectionTitle, Stat, StatusChip } from "@/components/ui";
import { MIN_PER_GROUP, behaviour, regionPatterns } from "@/lib/insights";
import { clients, sessions } from "@/lib/mock-data";
import { careElsewhere, feedback } from "@/lib/mock-reports";

export default function ClientReport() {
  const c = clients[0];
  const b = behaviour();
  const areas = regionPatterns().slice(0, 4);
  const mine = feedback.filter((f) => f.clientId === c.id);
  const adviceRows = sessions.flatMap((s) => s.followUps.filter((f) => f.advice).map((f) => ({ ...f, session: s.date })));

  const report = (
    <div className="flex flex-col gap-6">
      <Panel className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        <Stat value={`${b.responsePct}%`} label={`Check-ins answered (${b.checkInsAnswered} of ${b.checkInsSent})`} />
        <Stat value={`${b.homeCarePct}%`} label="Check-ins where home care was fully followed" />
        <Stat value={`${b.avgGapDays} days`} label="Usual gap between sessions" />
        <Stat value={`${b.avgRating}/5`} label="Average rating straight after a session" />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>
            <span className="flex items-center gap-2">
              <CalendarClock size={19} aria-hidden /> Booking rhythm
            </span>
          </SectionTitle>
          <p className="text-[15px]">
            {c.name.split(" ")[0]} has booked every {b.gaps.join(", ")} days, steady at about 3 weeks. The next session would usually fall around{" "}
            <strong>29 Nov</strong>.
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {[...sessions].reverse().map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 border-b border-line pb-2 last:border-0">
                <span>{s.date}</span>
                <span className="text-ink-soft">
                  Comfort {s.before.comfort} before, {s.after?.comfort ?? "?"} after
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-soft">On average comfort goes up {b.avgLift} points from before to straight after a session.</p>
        </Panel>

        <Panel>
          <SectionTitle>
            <span className="flex items-center gap-2">
              <Lightbulb size={19} aria-hidden /> Home care
            </span>
          </SectionTitle>
          <p className="text-[15px]">
            Fully followed at <strong>{b.followedN}</strong> check-ins, partly or not at <strong>{b.notFollowedN}</strong>.{" "}
            {b.homeCarePatternReady ? (
              <>
                Comfort averaged <strong>{b.comfortWhenFollowed}</strong> when followed and <strong>{b.comfortWhenNot}</strong> when not. A link, not
                proof of cause.
              </>
            ) : (
              <span className="text-ink-soft">
                Too few on each side to compare comfort yet (we wait for {MIN_PER_GROUP} of each).
              </span>
            )}
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {adviceRows.map((r) => (
              <li key={r.session + r.day} className="flex items-start justify-between gap-3 border-b border-line pb-2 last:border-0">
                <span>
                  Day {r.day} after {r.session.replace(/ \d{4}$/, "")}
                  {r.note && <span className="block text-ink-soft">&ldquo;{r.note}&rdquo;</span>}
                </span>
                <Pill className={r.advice === "Yes" ? "bg-good-wash text-good" : "bg-warn-wash text-warn"}>{r.advice}</Pill>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel>
        <SectionTitle>Areas that keep coming back</SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2">
          {areas.map((a) => (
            <li key={a.region} className="rounded-xl border border-line p-3">
              <p className="font-semibold">{a.label}</p>
              <p className="text-sm text-ink-soft">
                Worked on in {a.times} of {sessions.length} sessions. Average tension {a.avgTension} of 3.
                {a.leaning !== "even" && ` Tighter on the ${a.leaning}.`}
              </p>
              <div className="mt-2">
                <Bar value={a.times} max={sessions.length} />
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel>
        <SectionTitle>
          <span className="flex items-center gap-2">
            <HeartHandshake size={19} aria-hidden /> Care elsewhere
          </span>
        </SectionTitle>
        <p className="mb-3 text-sm text-ink-soft">
          Only what {c.name.split(" ")[0]} chose to show you. Other professionals they see, and notes they keep private, never appear here.
        </p>
        <ul className="flex flex-col gap-3">
          {careElsewhere.map((e) => (
            <li key={e.date + e.what} className="rounded-xl bg-mist p-3">
              <p className="font-semibold">
                {e.who} <span className="font-normal text-ink-soft">({e.role}), {e.date}</span>
              </p>
              <p className="mt-1 text-[15px]">{e.what}</p>
              <p className="mt-1 text-[13px] text-ink-soft">{e.source}</p>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel>
        <SectionTitle>
          <span className="flex items-center gap-2">
            <MessageCircleHeart size={19} aria-hidden /> What {c.name.split(" ")[0]} told you
          </span>
        </SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold text-good">Liked</p>
            <div className="flex flex-wrap gap-1.5">
              {[...new Set(mine.flatMap((f) => f.liked))].map((t) => (
                <Pill key={t} className="bg-good-wash text-good">
                  {t}
                </Pill>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-warn">Suggested</p>
            {mine.filter((f) => f.suggestion).map((f) => (
              <p key={f.date} className="text-[15px]">
                &ldquo;{f.suggestion}&rdquo; <span className="text-sm text-ink-soft">({f.date})</span>
              </p>
            ))}
          </div>
        </div>
      </Panel>

      <Panel className="border-tape">
        <SectionTitle>Suggested next steps</SectionTitle>
        <ul className="list-disc pl-5 text-[15px] leading-relaxed">
          <li>Day 10 check-in is due 18 Nov. Response has been high, so a nudge on 19 Nov is usually enough.</li>
          <li>Home care slips on busy weeks. Attach the 5-minute calf video so the routine is quicker.</li>
          <li>Sam asked for desk stretches. Their physio has started a calf-raise programme; keep your advice in step with it.</li>
          <li>Rhythm suggests the next booking around 29 Nov. Send the rebooking message on 22 Nov if nothing is booked.</li>
        </ul>
        <p className="mt-3 text-sm text-ink-soft">Suggestions only. You decide what to do.</p>
      </Panel>
    </div>
  );

  return (
    <>
      <Link href={`/therapist/clients/${c.id}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-tape">
        Back to {c.name}
      </Link>
      <header className="mt-1 mb-6">
        <h1 className="flex flex-wrap items-center gap-3 text-[30px] leading-tight font-semibold">
          Client report: {c.name} <PaidTag side="therapist" />
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
          <StatusChip status={c.status} /> Since 6 Sep 2026, {sessions.length} sessions
        </div>
      </header>
      <DemoPlanSwitch side="therapist" />
      <PlanGate
        side="therapist"
        title="See how each client is really doing between sessions"
        benefits={["Check-in and home-care habits", "Booking rhythm and when they're likely to rebook", "Care they get elsewhere, when they choose to share it", "What they liked and what they'd change"]}
        preview={report}
      >
        {report}
      </PlanGate>
      <div className="mt-6">
        <Notice>
          <span className="flex items-start gap-2">
            <ShieldCheck size={18} className="mt-0.5 shrink-0" aria-hidden />
            Built from Sam&apos;s passport under their consent for you to see check-ins and feedback. If they withdraw it, this report stops updating.
          </span>
        </Notice>
      </div>
    </>
  );
}
