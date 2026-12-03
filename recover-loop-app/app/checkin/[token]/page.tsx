"use client";

import { useState } from "react";
import { CalendarDays, CircleCheck } from "lucide-react";
import { HomeCareCheck } from "@/components/home-care";
import { Scale } from "@/components/forms";
import { PublicFrame } from "@/components/public-frame";
import { SafetyCheck, SafetyOutcome, safetyStatus, type SafetyAnswers } from "@/components/safety-check";
import { Button, Panel, cx, inputCls } from "@/components/ui";
import {
  changeLabels,
  changeQuestion,
  comfortQuestion,
  comfortScaleEnds,
  myActivities,
  safetyQuestionsFor,
  wellnessDisclaimer,
} from "@/copy/wording";
import { useDemoProfile } from "@/lib/demo-profile";
import { passportOwner, sessions, therapist } from "@/lib/mock-data";

type Done = "Yes" | "Partly" | "No";

/** Global Rating of Change: 7 labelled choices, worst to best. */
function ChangeQuestion({ value, onChange }: { value: number | null; onChange: (v: number) => void }) {
  return (
    <fieldset>
      <legend className="text-[17px] font-semibold">{changeQuestion}</legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-7" role="radiogroup">
        {changeLabels.map((l, i) => {
          const v = i - 3;
          const on = value === v;
          return (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(v)}
              className={cx(
                "flex min-h-12 items-center justify-center rounded-xl border px-2 text-center text-[14px] leading-tight font-semibold",
                on ? "border-tape bg-tape text-white" : "border-line bg-white text-ink",
              )}
            >
              {l}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

// Follow-ups check how the client feels. They are not a booking prompt.
export default function CheckIn() {
  const profile = useDemoProfile();
  const session = sessions[0];
  const questions = safetyQuestionsFor(profile.askPregnancy, "followUp");
  const [change, setChange] = useState<number | null>(null);
  const [comfort, setComfort] = useState<number | null>(null);
  const [acts, setActs] = useState<Record<string, number>>({});
  const [done, setDone] = useState<Record<string, Done>>({});
  const [answers, setAnswers] = useState<SafetyAnswers>({});
  const [sent, setSent] = useState(false);
  const status = safetyStatus(questions, answers);
  const complete =
    change !== null &&
    comfort !== null &&
    passportOwner.myActivities.every((a) => acts[a.id] !== undefined) &&
    session.homeCare.every((i) => done[i.id]) &&
    questions.every((q) => answers[q.id]);

  if (sent && status !== "green") {
    return (
      <PublicFrame>
        <div className="mt-4">
          <SafetyOutcome status={status} questions={questions} answers={answers} />
        </div>
        <p className="mt-6 text-sm text-ink-soft">{wellnessDisclaimer}</p>
      </PublicFrame>
    );
  }

  if (sent) {
    const doneCount = Object.values(done).filter((d) => d === "Yes").length;
    return (
      <PublicFrame>
        <Panel className="mt-4 text-center">
          <CircleCheck size={52} className="mx-auto text-good" aria-hidden />
          <h1 className="mt-4 text-2xl font-semibold">Thanks, {passportOwner.firstName}</h1>
          <p className="mt-2 text-ink-soft">Your answers are in your passport, and {therapist.firstName} can see how you&apos;re doing.</p>
          {doneCount > 0 && (
            <p className="mt-3 rounded-xl bg-good-wash px-3 py-2 text-[15px] text-good">
              You kept up {doneCount} of {session.homeCare.length} home care {session.homeCare.length === 1 ? "item" : "items"}. Nice work.
            </p>
          )}
        </Panel>
        <p className="mt-4 text-center text-sm text-ink-soft">
          Want another session?{" "}
          <a href={therapist.bookingUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold text-tape">
            <CalendarDays size={15} aria-hidden /> Book with {therapist.firstName}
          </a>
        </p>
      </PublicFrame>
    );
  }

  return (
    <PublicFrame>
      <p className="text-ink-soft">Day 3 check-in from {therapist.name}</p>
      <h1 className="mt-1 text-[26px] leading-tight font-semibold">Hi {passportOwner.firstName}, how are you feeling since Saturday&apos;s session?</h1>
      <p className="mt-2 mb-6 text-sm text-ink-soft">About 2 minutes. No login needed.</p>

      <div className="flex flex-col gap-4">
        <Panel>
          <ChangeQuestion value={change} onChange={setChange} />
        </Panel>
        <Panel>
          <Scale label={comfortQuestion} ends={comfortScaleEnds} value={comfort} onChange={setComfort} />
        </Panel>
        <Panel>
          <h2 className="text-[17px] font-semibold">{myActivities.followUpTitle}</h2>
          <p className="mt-0.5 mb-4 text-sm text-ink-soft">The activities you named in your assessment.</p>
          <div className="flex flex-col gap-6">
            {passportOwner.myActivities.map((a) => (
              <div key={a.id}>
                <Scale
                  label={`${a.text}: ${myActivities.followUpRate.charAt(0).toLowerCase()}${myActivities.followUpRate.slice(1)}`}
                  ends={myActivities.ends}
                  value={acts[a.id] ?? null}
                  onChange={(v) => setActs({ ...acts, [a.id]: v })}
                />
                <p className="mt-2 text-sm text-ink-soft">At your assessment: {a.baseline} out of 10.</p>
              </div>
            ))}
          </div>
        </Panel>
        <Panel>
          <HomeCareCheck items={session.homeCare} value={done} onChange={setDone} />
        </Panel>
        <SafetyCheck title="A few safety questions" askPregnancy={profile.askPregnancy} context="followUp" answers={answers} onChange={setAnswers} />
        <Panel>
          <label className="block">
            <span className="mb-1.5 block text-[17px] font-semibold">Anything else? (optional)</span>
            <textarea className={cx(inputCls, "min-h-24 py-3")} placeholder="For example, how your last run felt" />
          </label>
        </Panel>
        <Button disabled={!complete} onClick={() => setSent(true)}>
          {complete ? "Send my answers" : "Answer every question to send"}
        </Button>
        <p className="text-sm text-ink-soft">{wellnessDisclaimer} This link works once and expires in 7 days.</p>
      </div>
    </PublicFrame>
  );
}
