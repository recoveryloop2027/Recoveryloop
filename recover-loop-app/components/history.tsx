"use client";

/*
  The client's history, built to be read at a glance:
  - StorySummary: three plain facts about the whole record.
  - RecoveryStory: sessions by month, each one a "journey" that opens on tap.
  - JourneyCard: one session in the order it happened: what the client said
    before, what the therapist recorded, how it felt straight after, and the
    follow-ups on the days the therapist chose.
  - AreaHistory: everything that happened to one body area over time.
*/

import Link from "next/link";
import { useState } from "react";
import { CalendarDays, ChevronDown, Clock, Layers, MessageCircle, Stethoscope, TrendingUp, UserRound } from "lucide-react";
import { bodyMapPair, changeLabel, hops, journeySteps, sessionRatingLabels, tensionLabels, type HomeCareItem } from "@/copy/wording";
import { HomeCareList } from "./home-care";
import { reportedColor, tensionColors } from "@/lib/body-colors";
import { BodyMapPair } from "./body-map/body-map-reported";
import { sessions as allSessions, therapist, type FollowUp, type SessionSummary } from "@/lib/mock-data";
import { spotLabel, type SpotKey } from "@/lib/regions";
import { ButtonLink, cx } from "./ui";

type Viewer = "client" | "therapist";

/** Latest comfort the client reported for a session (last answered follow-up, else straight after). */
function latestComfort(s: SessionSummary): number | null {
  const answered = s.followUps.filter((f) => f.status === "answered" && f.comfort !== undefined);
  return answered.length ? answered[answered.length - 1].comfort! : (s.after?.comfort ?? null);
}

function spotCounts(list: SessionSummary[]) {
  const counts = new Map<SpotKey, number>();
  list.forEach((s) => (Object.keys(s.spots) as SpotKey[]).forEach((k) => counts.set(k, (counts.get(k) ?? 0) + 1)));
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

/* ---------- Small pieces ---------- */

function AreaChips({ spots, max }: { spots: SessionSummary["spots"]; max?: number }) {
  const entries = Object.entries(spots) as [SpotKey, number][];
  const shown = max ? entries.slice(0, max) : entries;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Areas worked on">
      {shown.map(([k, t]) => (
        <li key={k} className="inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[13px]">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: tensionColors[t] }} aria-hidden />
          {spotLabel(k)}
          {!max && <span className="text-ink-soft">({tensionLabels[t].toLowerCase()})</span>}
        </li>
      ))}
      {max && entries.length > max && <li className="rounded-full bg-mist px-2.5 py-1 text-[13px] text-ink-soft">+{entries.length - max}</li>}
    </ul>
  );
}

/** Areas the client marked on their own body map before the session. */
function ReportedChips({ spots }: { spots: SpotKey[] }) {
  if (spots.length === 0) return <span className="text-ink-soft">No areas marked</span>;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Areas marked before the session">
      {spots.map((k) => (
        <li key={k} className="inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[13px]">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: reportedColor }} aria-hidden />
          {spotLabel(k)}
        </li>
      ))}
    </ul>
  );
}

/** Comfort at each moment of one session, as a row of labelled bars. */
export function ComfortTrack({ session }: { session: SessionSummary }) {
  const points: { label: string; value: number | null; tone: "before" | "after" | "wait" }[] = [
    { label: "Before", value: session.before.comfort, tone: "before" },
    { label: "After", value: session.after?.comfort ?? null, tone: session.after ? "after" : "wait" },
    ...session.followUps.map((f) => ({
      label: `Day ${f.day}`,
      value: f.status === "answered" ? (f.comfort ?? null) : null,
      tone: f.status === "answered" ? ("after" as const) : ("wait" as const),
    })),
  ];
  return (
    <figure>
      <figcaption className="mb-2 text-sm font-semibold">Comfort, 0 to 10</figcaption>
      <ol className="flex items-end gap-2">
        {points.map((p) => (
          <li key={p.label} className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <span className={cx("text-[15px] font-semibold tabular-nums", p.value === null && "text-ink-soft")}>{p.value ?? "–"}</span>
            <span className="flex h-12 w-full max-w-14 items-end rounded-lg bg-mist">
              {p.value !== null ? (
                <span
                  className={cx("w-full rounded-lg", p.tone === "before" ? "bg-ink-soft/60" : "bg-tape")}
                  style={{ height: `${Math.max(8, p.value * 10)}%` }}
                />
              ) : (
                <span className="h-full w-full rounded-lg border-2 border-dashed border-line" />
              )}
            </span>
            <span className="text-center text-[12px] leading-tight text-ink-soft">{p.label}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Step({
  n,
  title,
  from,
  tone,
  Icon,
  last,
  children,
}: {
  n: number;
  title: string;
  from: string;
  tone: "client" | "therapist";
  Icon: typeof UserRound;
  last?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className="relative flex gap-3">
      {!last && <span className="absolute top-8 bottom-0 left-[15px] w-0.5 bg-line" aria-hidden />}
      <span
        className={cx(
          "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-[13px] font-bold",
          tone === "therapist" ? "bg-ink text-white" : "bg-tape-wash text-tape-deep",
        )}
        aria-hidden
      >
        {n}
      </span>
      <div className={cx("min-w-0 flex-1", !last && "pb-6")}>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h4 className="font-display text-[17px] font-semibold">{title}</h4>
          <span
            className={cx(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-semibold",
              tone === "therapist" ? "bg-ink text-white" : "bg-tape-wash text-tape-deep",
            )}
          >
            <Icon size={12} aria-hidden /> {from}
          </span>
        </div>
        <div className="mt-2 text-[15px]">{children}</div>
      </div>
    </li>
  );
}

function Quote({ children }: { children: React.ReactNode }) {
  return <p className="border-l-[3px] border-tape/40 pl-3 leading-relaxed">&ldquo;{children}&rdquo;</p>;
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-3">
      <dt className="text-[13px] font-semibold tracking-wide text-ink-soft uppercase">{label}</dt>
      <dd className="mt-1 leading-relaxed">{children}</dd>
    </div>
  );
}

function FollowUpRow({ f, viewer, homeCareItems }: { f: FollowUp; viewer: Viewer; homeCareItems?: HomeCareItem[] }) {
  return (
    <li className="rounded-xl border border-line p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold">
          Day {f.day} <span className="font-normal text-ink-soft">· {f.date}</span>
        </span>
        {f.status === "answered" && <span className="rounded-full bg-good-wash px-2.5 py-0.5 text-[13px] font-semibold text-good">Answered</span>}
        {f.status === "due" && <span className="rounded-full bg-warn-wash px-2.5 py-0.5 text-[13px] font-semibold text-warn">Due now</span>}
        {f.status === "scheduled" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-0.5 text-[13px] text-ink-soft">
            <Clock size={12} aria-hidden /> Scheduled
          </span>
        )}
      </div>
      {f.status === "answered" && (
        <>
          <p className="mt-1.5 text-sm text-ink-soft">
            {f.change !== undefined && (
              <>
                Compared with before: <strong className="text-ink">{changeLabel(f.change)}</strong> ·{" "}
              </>
            )}
            Comfort <strong className="text-ink">{f.comfort}/10</strong> · Activities <strong className="text-ink">{f.activity}/10</strong>
            {f.advice && !f.homeCareDone && (
              <>
                {" "}
                · Home care done: <strong className="text-ink">{f.advice}</strong>
              </>
            )}
          </p>
          {f.homeCareDone && homeCareItems && (
            <ul className="mt-1.5 flex flex-col gap-0.5 text-sm text-ink-soft">
              {homeCareItems.map((i) => (
                <li key={i.id}>
                  {i.text}: <strong className="text-ink">{f.homeCareDone![i.id] ?? "–"}</strong>
                </li>
              ))}
            </ul>
          )}
          {f.note && <p className="mt-2 text-sm">&ldquo;{f.note}&rdquo;</p>}
        </>
      )}
      {f.status === "due" &&
        (viewer === "client" ? (
          <ButtonLink href="/checkin/demo" className="mt-3 min-h-11 w-full text-sm sm:w-auto">
            Answer now, under a minute
          </ButtonLink>
        ) : (
          <p className="mt-1.5 text-sm text-ink-soft">Sent to the client. Waiting for an answer.</p>
        ))}
      {f.status === "scheduled" && <p className="mt-1.5 text-sm text-ink-soft">Goes out on {f.date}.</p>}
    </li>
  );
}

/* ---------- One session, start to finish ---------- */

export function JourneyCard({
  session: s,
  viewer = "client",
  defaultOpen = false,
  footer,
}: {
  session: SessionSummary;
  viewer?: Viewer;
  defaultOpen?: boolean;
  footer?: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [compare, setCompare] = useState(false);
  const latest = latestComfort(s);
  const you = viewer === "client";
  const who = you ? "From you" : "From the client";
  const firstName = s.therapist.split(" ")[0];
  const panelId = `journey-${s.id}`;

  return (
    <article className={cx("overflow-hidden rounded-2xl border bg-paper transition-colors", open ? "border-tape/50" : "border-line")}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-start gap-3 p-4 text-left"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[17px] font-semibold">{s.date}</span>
          <span className="block text-sm text-ink-soft">Session with {s.therapist}</span>
          <span className="mt-2.5 block">
            <AreaChips spots={s.spots} max={3} />
          </span>
        </span>
        <span className="flex shrink-0 flex-col items-end gap-1">
          {latest !== null && (
            <span className="text-right">
              <span className="block font-display text-[20px] leading-none font-semibold tabular-nums">
                {s.before.comfort} <span className="text-ink-soft">→</span> {latest}
              </span>
              <span className="text-[12px] text-ink-soft">comfort</span>
            </span>
          )}
          <ChevronDown size={20} aria-hidden className={cx("mt-1 text-ink-soft transition-transform", open && "rotate-180")} />
        </span>
      </button>

      {open && (
        <div id={panelId} className="border-t border-line p-4">
          <div className="mb-5 rounded-xl bg-chalk p-3">
            <ComfortTrack session={s} />
          </div>

          <ol>
            <Step n={1} title={journeySteps.before} from={who} tone="client" Icon={UserRound}>
              <Quote>{s.before.words}</Quote>
              <dl>
                <Fact label={you ? "Where you felt it" : "Where they felt it"}>
                  <ReportedChips spots={s.before.reported} />
                </Fact>
                <Fact label={you ? "What you wanted" : "What they wanted"}>{s.before.hope}</Fact>
              </dl>
            </Step>

            <Step n={2} title={journeySteps.session} from={`From ${firstName}`} tone="therapist" Icon={Stethoscope}>
              <p className="leading-relaxed">{s.summary}</p>
              <dl>
                <Fact label={you ? `What ${firstName} found` : "What you found"}>
                  <AreaChips spots={s.spots} />
                </Fact>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => setCompare(!compare)}
                    aria-expanded={compare}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-paper px-3.5 text-sm font-semibold text-tape"
                  >
                    <Layers size={17} aria-hidden /> {compare ? bodyMapPair.hide : bodyMapPair.show}
                  </button>
                  {compare && (
                    <div className="mt-3 rounded-xl bg-chalk p-3">
                      <BodyMapPair felt={s.before.reported} found={s.spots} otherName={you ? firstName : "the client"} viewer={viewer} />
                    </div>
                  )}
                </div>
                <Fact label="What was done">
                  <span className="flex flex-wrap gap-1.5">
                    {s.did.map((d) => (
                      <span key={d} className="rounded-full border border-line px-2.5 py-1 text-[13px]">
                        {d}
                      </span>
                    ))}
                  </span>
                </Fact>
                <Fact label="What to expect">{s.expected}</Fact>
                <Fact label="Home care">
                  <HomeCareList items={s.homeCare} />
                </Fact>
                <Fact label={`Follow-ups ${firstName} chose`}>
                  {s.followUpDays.map((d) => `day ${d}`).join(", ")}, asking about {s.checkInFocus}
                </Fact>
              </dl>
            </Step>

            <Step n={3} title={journeySteps.after} from={who} tone="client" Icon={MessageCircle}>
              {s.after ? (
                <>
                  <p className="text-sm text-ink-soft">
                    Session: <strong className="text-ink">{sessionRatingLabels[s.after.rating - 1]}</strong> · Comfort{" "}
                    <strong className="text-ink">{s.after.comfort}/10</strong>
                  </p>
                  <div className="mt-2">
                    <Quote>{s.after.words}</Quote>
                  </div>
                </>
              ) : you ? (
                <ButtonLink href="/client/after" className="min-h-11 text-sm">
                  Tell {firstName} how it went
                </ButtonLink>
              ) : (
                <p className="text-ink-soft">Not answered yet.</p>
              )}
            </Step>

            <Step n={4} title={journeySteps.followUps} from={who} tone="client" Icon={TrendingUp} last>
              <ul className="flex flex-col gap-2">
                {s.followUps.map((f) => (
                  <FollowUpRow key={f.day} f={f} viewer={viewer} homeCareItems={s.homeCare} />
                ))}
              </ul>
            </Step>
          </ol>

          <div className="mt-5 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-soft">
              Recorded by <strong className="text-ink">{s.therapist}</strong>, {s.date}
            </p>
            {you && (
              <ButtonLink href={therapist.bookingUrl} target="_blank" rel="noreferrer" variant="secondary" className="min-h-11 text-sm">
                <CalendarDays size={17} aria-hidden /> Book again with {firstName}
              </ButtonLink>
            )}
          </div>
          {footer}
        </div>
      )}
    </article>
  );
}

/* ---------- The whole record ---------- */

export function StorySummary({ viewer = "client" }: { viewer?: Viewer }) {
  const list = allSessions;
  const first = list[list.length - 1];
  const latest = latestComfort(list[0]);
  const [topSpot, topCount] = spotCounts(list)[0];
  const due = list.flatMap((s) => s.followUps).find((f) => f.status === "due");
  const your = viewer === "client" ? "Your" : "Their";

  const facts = [
    { value: String(list.length), label: `sessions since ${first.date.split(" ").slice(1, 2).join(" ")}` },
    { value: `${first.before.comfort} → ${latest ?? "–"}`, label: "comfort, first visit to now" },
    { value: `${topCount} of ${list.length}`, label: `sessions on ${spotLabel(topSpot).toLowerCase()}` },
  ];

  return (
    <section className="rounded-2xl bg-ink p-5 text-white">
      <h2 className="font-display text-lg font-semibold">{your} story so far</h2>
      <dl className="mt-4 grid grid-cols-3 gap-3">
        {facts.map((f) => (
          <div key={f.label}>
            <dd className="font-display text-[26px] leading-none font-semibold tabular-nums sm:text-[32px]">{f.value}</dd>
            <dt className="mt-1.5 text-[13px] leading-snug text-white/75">{f.label}</dt>
          </div>
        ))}
      </dl>
      {due && (
        <p className="mt-4 rounded-xl bg-white/10 px-3 py-2 text-sm">
          Next: day {due.day} follow-up, due {due.date}.
        </p>
      )}
    </section>
  );
}

export function RecoveryStory({ viewer = "client", renderFooter }: { viewer?: Viewer; renderFooter?: (s: SessionSummary) => React.ReactNode }) {
  const [filter, setFilter] = useState<SpotKey | "all">("all");
  const top = spotCounts(allSessions).slice(0, 5);
  const list = filter === "all" ? allSessions : allSessions.filter((s) => s.spots[filter] !== undefined);
  const months = [...new Set(list.map((s) => s.month))];

  return (
    <div>
      <div className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by body area">
        {[{ id: "all" as const, label: "Everything" }, ...top.map(([k, n]) => ({ id: k, label: `${spotLabel(k)} (${n})` }))].map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setFilter(o.id)}
            aria-pressed={filter === o.id}
            className={cx(
              "min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold",
              filter === o.id ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink-soft",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-6">
        {months.map((m) => (
          <section key={m}>
            <h3 className="mb-2.5 text-[13px] font-semibold tracking-wide text-ink-soft uppercase">{m}</h3>
            <div className="flex flex-col gap-3">
              {list
                .filter((s) => s.month === m)
                .map((s) => (
                  <JourneyCard key={s.id} session={s} viewer={viewer} defaultOpen={s.id === allSessions[0].id} footer={renderFooter?.(s)} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ---------- One body area over time ---------- */

export function AreaHistory({ spot }: { spot: SpotKey }) {
  const chronological = [...allSessions].reverse();
  const worked = allSessions.filter((s) => s.spots[spot] !== undefined);

  return (
    <div>
      <h2 className="text-xl font-semibold">{spotLabel(spot)}</h2>
      <p className="mt-1 text-sm text-ink-soft">
        Worked on in {worked.length} of {allSessions.length} sessions
      </p>

      {worked.length > 0 && (
        <figure className="mt-4 rounded-xl bg-chalk p-3">
          <figcaption className="mb-3 text-sm">
            <span className="font-semibold">Tension at each session</span>
            <span className="mt-0.5 block text-ink-soft">{hops.tensionNote}</span>
          </figcaption>
          <ol className="flex items-end gap-2">
            {chronological.map((s) => {
              const t = s.spots[spot];
              return (
                <li key={s.id} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                  <span className="flex h-16 w-full items-end justify-center">
                    {t !== undefined ? (
                      <span className="w-full max-w-12 rounded-lg" style={{ height: `${25 + t * 25}%`, background: tensionColors[t] }} />
                    ) : (
                      <span className="h-1 w-full max-w-12 rounded-full bg-line" />
                    )}
                  </span>
                  <span className="text-center text-[12px] leading-tight font-semibold">{t !== undefined ? tensionLabels[t] : "Not worked"}</span>
                  <span className="text-center text-[12px] leading-tight text-ink-soft">{s.date.replace(" 2026", "")}</span>
                </li>
              );
            })}
          </ol>
        </figure>
      )}

      <ol className="mt-4 flex flex-col gap-3">
        {worked.map((s) => (
          <li key={s.id} className="rounded-xl border border-line p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold">{s.date}</span>
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: tensionColors[s.spots[spot]!] }} aria-hidden />
                {tensionLabels[s.spots[spot]!]} tension
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed">{s.summary}</p>
            <p className="mt-2 text-sm text-ink-soft">
              <strong className="text-ink">What to expect:</strong> {s.expected}
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              Comfort {s.before.comfort} before → {latestComfort(s) ?? "–"} at the last follow-up
            </p>
          </li>
        ))}
        {worked.length === 0 && <li className="text-ink-soft">No sessions have included this area yet.</li>}
      </ol>
    </div>
  );
}

/* ---------- Switch between the two ways of reading history ---------- */

export function HistoryViewSwitch({ active }: { active: "story" | "body" }) {
  const tabs = [
    { id: "story", href: "/client/history", label: "Story" },
    { id: "body", href: "/client/body", label: "By body area" },
  ] as const;
  return (
    <nav aria-label="History view" className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-mist p-1 sm:inline-grid sm:w-80">
      {tabs.map((t) => (
        <Link
          key={t.id}
          href={t.href}
          aria-current={active === t.id ? "page" : undefined}
          className={cx(
            "flex min-h-11 items-center justify-center rounded-lg text-[15px] font-semibold",
            active === t.id ? "bg-paper text-ink shadow-sm" : "text-ink-soft hover:text-ink",
          )}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}