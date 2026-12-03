"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarClock, CircleCheck, Lock, Sparkles, TriangleAlert, UserRound, Users } from "lucide-react";
import { BodyMapEditor, type BodyEntries } from "@/components/body-map/body-map-editor";
import { BodyMapPair } from "@/components/body-map/body-map-reported";
import { HomeCareEditor } from "@/components/home-care";
import { HopsHeading, HopsNav, ObservationFields, SpecialTests, type TestRow } from "@/components/hops";
import { Button, ButtonLink, Notice, Panel, SectionTitle, cx, inputCls } from "@/components/ui";
import { aiDraftNotice, bodyMapPair, fill, hops } from "@/copy/wording";
import { reportedColor } from "@/lib/body-colors";
import { aiDraft, todayBefore } from "@/lib/mock-data";
import { spotLabel, type SpotKey } from "@/lib/regions";

const initialEntries: BodyEntries = Object.fromEntries(
  Object.entries(aiDraft.spots).map(([k, t]) => [
    k,
    { tension: t, techniques: aiDraft.techniques[k as SpotKey] ?? [], findings: aiDraft.palpation[k as SpotKey] ?? [] },
  ]),
);

// Follow-up days the therapist can choose from (at most 4 per session).
const dayOptions = [1, 2, 3, 5, 7, 10, 14, 21];
const MAX_FOLLOW_UPS = 4;
const SESSION_DAY = 11; // the sample session is on 11 Nov
function dateFor(daysAfter: number) {
  const d = SESSION_DAY + daysAfter;
  return d > 30 ? `${d - 30} Dec` : `${d} Nov`;
}

export default function ReviewDraft() {
  const [entries, setEntries] = useState<BodyEntries>(initialEntries);
  const [selected, setSelected] = useState<SpotKey | null>(null);
  const [seen, setSeen] = useState<string[]>(aiDraft.observation);
  const [seenNote, setSeenNote] = useState(aiDraft.observationNote);
  const [tests, setTests] = useState<TestRow[]>(aiDraft.tests);
  const found = Object.fromEntries(Object.entries(entries).map(([k, v]) => [k, v!.tension])) as Partial<Record<SpotKey, number>>;
  const [observations, setObservations] = useState(aiDraft.observations);
  const [care, setCare] = useState(aiDraft.homeCare);
  const [nextBooked, setNextBooked] = useState<"Yes" | "Not yet" | "Don't know" | null>(null);
  const [summary, setSummary] = useState(aiDraft.clientSummary);
  const [expected, setExpected] = useState(
    "Your calf may feel tender for a day or two. It should then start to ease, and feel looser on easy runs within about a week.",
  );
  const [focus, setFocus] = useState(aiDraft.checkInFocus);
  const [days, setDays] = useState<number[]>([3, 10]);
  const [shareAreas, setShareAreas] = useState(true);
  const [shareAdvice, setShareAdvice] = useState(true);
  const [showTranscript, setShowTranscript] = useState(false);
  const [approved, setApproved] = useState(false);

  const toggleDay = (d: number) => {
    if (days.includes(d)) setDays(days.filter((x) => x !== d));
    else if (days.length < MAX_FOLLOW_UPS) setDays([...days, d].sort((a, b) => a - b));
  };

  if (approved) {
    return (
      <div className="mx-auto max-w-lg py-10 text-center">
        <CircleCheck size={56} className="mx-auto text-good" aria-hidden />
        <h1 className="mt-4 text-[28px] font-semibold">Note approved</h1>
        <p className="mt-2 text-ink-soft">
          Sam&apos;s summary is now in their Recovery Passport. We&apos;ll ask Sam today how the session went
          {days.length > 0 && <>, then follow up on {days.map((d) => `${dateFor(d)} (day ${d})`).join(", ")}</>}. Every
          message carries your name and booking link.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href="/therapist">Back to clients</ButtonLink>
          <ButtonLink href="/therapist/clients/c1" variant="secondary">
            View Sam Patel
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <>
      <header className="mb-5">
        <Link href="/therapist/sessions/new" className="inline-flex min-h-11 items-center text-sm font-semibold text-tape">
          New session
        </Link>
        <h1 className="mt-1 text-[28px] leading-tight font-semibold">Check the draft for {aiDraft.client}</h1>
        <p className="mt-1 text-ink-soft">Session on {aiDraft.date}</p>
      </header>

      <div className="mb-5">
        <Notice tone="info">
          <span className="flex items-start gap-2">
            <Sparkles size={18} className="mt-0.5 shrink-0" aria-hidden /> {aiDraftNotice}
          </span>
        </Notice>
      </div>

      <div className="mb-2">
        <h2 className="text-xl font-semibold">{hops.title}</h2>
        <p className="mt-1 mb-3 text-sm text-ink-soft">{hops.intro}</p>
      </div>
      <HopsNav />

      {aiDraft.uncertain.length > 0 && (
        <div className="mb-6">
          <Notice tone="warn">
            <span className="flex items-start gap-2">
              <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden />
              <span>
                <strong className="font-semibold">AI wasn&apos;t sure about:</strong> {aiDraft.uncertain.join(" ")}
              </span>
            </span>
          </Notice>
        </div>
      )}

      <div id="hops-H" className="scroll-mt-20">
        <Panel className="mb-5 border-tape/30 bg-tape-wash/40">
          <HopsHeading letter="H" sub="From Sam, before the session" />
          <p className="border-l-[3px] border-tape/40 pl-3 text-[15px] leading-relaxed">&ldquo;{todayBefore.words}&rdquo;</p>
          <p className="mt-3 text-sm text-ink-soft">
            Comfort <strong className="text-ink">{todayBefore.comfort}/10</strong> · Wants:{" "}
            <strong className="text-ink">{todayBefore.hope}</strong> · Safety questions: all &ldquo;no&rdquo;
          </p>
          <div className="mt-3">
            <p className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold">
              <UserRound size={15} aria-hidden /> Sam marked on their body map
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {todayBefore.reported.map((k) => (
                <li key={k} className="inline-flex items-center gap-1.5 rounded-full bg-paper px-2.5 py-1 text-[13px]">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: reportedColor }} aria-hidden />
                  {spotLabel(k)}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/therapist/clients/c1" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-tape">
            Sam&apos;s full record and health check
          </Link>
        </Panel>
      </div>

      <div id="hops-O" className="scroll-mt-20">
        <Panel className="mb-5">
          <HopsHeading letter="O" />
          <ObservationFields value={seen} onChange={setSeen} note={seenNote} onNoteChange={setSeenNote} />
        </Panel>
      </div>

      <div id="hops-P" className="scroll-mt-20">
        <Panel className="mb-5">
          <HopsHeading letter="P" sub="What you felt by hand. This becomes the body map Sam sees." />
          <BodyMapEditor entries={entries} onChange={setEntries} selected={selected} onSelect={setSelected} />
        </Panel>
      </div>

      <div id="hops-S" className="scroll-mt-20">
        <Panel className="mb-5">
          <HopsHeading letter="S" sub="Left and right recorded separately" />
          <SpecialTests rows={tests} onChange={setTests} />
        </Panel>
      </div>

      <Panel className="mb-6">
        <SectionTitle>{bodyMapPair.reviewTitle}</SectionTitle>
        <p className="-mt-1 mb-3 text-sm text-ink-soft">{fill(bodyMapPair.reviewNote, "Sam")}</p>
        <BodyMapPair felt={todayBefore.reported} found={found} otherName="Sam" viewer="therapist" />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>
            <span className="flex items-center gap-2">
              <Lock size={18} aria-hidden /> Private note
            </span>
          </SectionTitle>
          <p className="mb-3 text-sm text-ink-soft">Only you can see this. It stays in your words.</p>
          <label className="block">
            <span className="mb-1.5 block text-[15px] font-semibold">Observations</span>
            <textarea className={cx(inputCls, "min-h-32 py-3")} value={observations} onChange={(e) => setObservations(e.target.value)} />
          </label>
          <button type="button" onClick={() => setShowTranscript((s) => !s)} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-tape">
            {showTranscript ? "Hide" : "Show"} what you said
          </button>
          {showTranscript && <p className="mt-2 rounded-xl bg-mist p-3 text-sm text-ink-soft">{aiDraft.transcript}</p>}
        </Panel>

        <Panel className="border-tape/40">
          <SectionTitle>
            <span className="flex items-center gap-2">
              <Users size={18} aria-hidden /> Client summary
            </span>
          </SectionTitle>
          <p className="mb-3 text-sm text-ink-soft">
            Goes into Sam&apos;s Recovery Passport. Plain English, no medical terms.
          </p>
          <label className="block">
            <span className="mb-1.5 block text-[15px] font-semibold">What you worked on</span>
            <textarea className={cx(inputCls, "min-h-36 py-3")} value={summary} onChange={(e) => setSummary(e.target.value)} />
            <span className="mt-1 block text-sm text-ink-soft">{summary.trim().split(/\s+/).length} of 120 words</span>
          </label>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-[15px] font-semibold">What Sam should expect</span>
            <textarea className={cx(inputCls, "min-h-24 py-3")} value={expected} onChange={(e) => setExpected(e.target.value)} />
            <span className="mt-1 block text-sm text-ink-soft">How it may feel over the next days. Sam&apos;s follow-ups are compared with this.</span>
          </label>
          <div className="mt-4">
            <HomeCareEditor items={care} onChange={setCare} />
          </div>
          <fieldset className="mt-4 flex flex-col gap-2">
            <legend className="mb-2 text-[15px] font-semibold">Also share with Sam</legend>
            <label className="flex min-h-11 items-center gap-3">
              <input type="checkbox" className="h-5 w-5 accent-[#2d4fc4]" checked={shareAreas} onChange={(e) => setShareAreas(e.target.checked)} />
              Body areas and tension levels
            </label>
            <label className="flex min-h-11 items-center gap-3">
              <input type="checkbox" className="h-5 w-5 accent-[#2d4fc4]" checked={shareAdvice} onChange={(e) => setShareAdvice(e.target.checked)} />
              Home care advice
            </label>
          </fieldset>
        </Panel>
      </div>

      <Panel className="mt-6">
        <SectionTitle>
          <span className="flex items-center gap-2">
            <CalendarClock size={18} aria-hidden /> Follow-ups
          </span>
        </SectionTitle>
        <p className="mb-4 text-sm text-ink-soft">
          Sam is asked how the session went straight away. Then choose the days you want to hear from them, up to{" "}
          {MAX_FOLLOW_UPS}.
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Follow-up days">
          {dayOptions.map((d) => {
            const on = days.includes(d);
            const full = !on && days.length >= MAX_FOLLOW_UPS;
            return (
              <button
                key={d}
                type="button"
                aria-pressed={on}
                disabled={full}
                onClick={() => toggleDay(d)}
                className={cx(
                  "flex min-h-14 min-w-[72px] flex-col items-center justify-center rounded-xl border px-3 text-[15px] font-semibold disabled:opacity-40",
                  on ? "border-tape bg-tape text-white" : "border-line bg-white text-ink",
                )}
              >
                Day {d}
                <span className={cx("text-[12px] font-normal", on ? "text-white/85" : "text-ink-soft")}>{dateFor(d)}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-ink-soft">
          {days.length === 0 ? "No follow-ups will be sent for this session." : `Sam will hear from you on ${days.map((d) => dateFor(d)).join(", ")}.`}
        </p>
        <label className="mt-4 block">
          <span className="mb-1.5 block text-[15px] font-semibold">Follow-ups will ask about</span>
          <input className={inputCls} value={focus} maxLength={60} onChange={(e) => setFocus(e.target.value)} />
          <span className="mt-1 block text-sm text-ink-soft">Suggested from your note. Edit it if it isn&apos;t right.</span>
        </label>
      </Panel>

      <Panel className="mt-6">
        <fieldset>
          <legend className="text-[15px] font-semibold">Has Sam already booked their next session?</legend>
          <p className="mt-0.5 mb-3 text-sm text-ink-soft">
            However they booked: your website, Treatwell, Fresha, phone or in person. Optional, and only you see it.
          </p>
          <div className="grid grid-cols-3 gap-2" role="radiogroup">
            {(["Yes", "Not yet", "Don't know"] as const).map((v) => (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={nextBooked === v}
                onClick={() => setNextBooked(v)}
                className={cx(
                  "min-h-12 rounded-xl border text-[15px] font-semibold",
                  nextBooked === v ? "border-ink bg-ink text-white" : "border-line bg-white",
                )}
              >
                {v}
              </button>
            ))}
          </div>
          {nextBooked === "Yes" && (
            <label className="mt-3 block">
              <span className="mb-1.5 block text-sm font-semibold">Date (optional)</span>
              <input type="date" className={inputCls} />
            </label>
          )}
          <p className="mt-3 text-sm text-ink-soft">
            Whether they came back is counted from the sessions you record, so you never need to connect your booking system.
          </p>
        </fieldset>
      </Panel>

      <div className="sticky bottom-20 z-10 mt-6 lg:bottom-4">
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-paper/95 p-3 shadow-[0_8px_24px_-12px_rgba(31,42,46,0.35)] backdrop-blur">
          <span className="hidden flex-1 text-sm text-ink-soft sm:block">Nothing is shared and no follow-ups are sent until you approve.</span>
          <Button variant="secondary" className="flex-1 sm:flex-none">Save for later</Button>
          <Button className="flex-1 sm:flex-none" onClick={() => setApproved(true)}>
            Approve note
          </Button>
        </div>
      </div>
    </>
  );
}
