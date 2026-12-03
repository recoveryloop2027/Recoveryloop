"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { BodyMapPicker } from "@/components/body-map/body-map-reported";
import { Scale } from "@/components/forms";
import { SafetyCheck, SafetyOutcome, safetyStatus, type SafetyAnswers } from "@/components/safety-check";
import { Button, ButtonLink, Notice, PageHeader, Panel, cx, inputCls } from "@/components/ui";
import { beforeSession as b, comfortFeedback, comfortScaleEnds, safetyQuestionsFor, wellnessDisclaimer } from "@/copy/wording";
import { useDemoProfile } from "@/lib/demo-profile";
import { passportOwner, therapist } from "@/lib/mock-data";
import type { SpotKey } from "@/lib/regions";

// Step 1 of a session's journey: the client says how things feel before the therapist starts.
// This is the "History" part of HOPS: the client's own words, rating and body map.
export default function BeforeSession() {
  const profile = useDemoProfile();
  const questions = safetyQuestionsFor(profile.askPregnancy);
  const [comfort, setComfort] = useState<number | null>(null);
  const [areas, setAreas] = useState<SpotKey[]>([]);
  const [answers, setAnswers] = useState<SafetyAnswers>({});
  const [sent, setSent] = useState(false);
  const status = safetyStatus(questions, answers);
  const pregnant = answers.pregnancy === "yes";
  const healthChanged = answers.healthChange === "yes";
  const hc = passportOwner.healthCheck;
  const complete = comfort !== null && questions.every((q) => answers[q.id]);

  if (sent) {
    return (
      <div className="mx-auto max-w-lg py-8">
        {status !== "green" ? (
          <SafetyOutcome status={status} questions={questions} answers={answers} />
        ) : (
          <div className="text-center">
            <CircleCheck size={56} className="mx-auto text-good" aria-hidden />
            <h1 className="mt-4 text-[28px] font-semibold">Sent to {therapist.firstName}</h1>
            <p className="mt-2 text-ink-soft">
              {therapist.firstName} will read this before you arrive and check the areas you marked. After your session
              we&apos;ll ask how it went.
            </p>
            {pregnant && (
              <div className="mt-4 text-left">
                <Notice tone="info">{questions.find((q) => q.id === "pregnancy")!.advice}</Notice>
              </div>
            )}
            {healthChanged && (
              <div className="mt-4 text-left">
                <Notice tone="info">
                  {questions.find((q) => q.id === "healthChange")!.advice}{" "}
                  <Link href="/client/assessment" className="font-semibold underline underline-offset-2">
                    Update my health check
                  </Link>
                </Notice>
              </div>
            )}
          </div>
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href="/client/history">See my history</ButtonLink>
          <ButtonLink href="/client" variant="secondary">
            Back to my passport
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title={b.title} intro={`${b.intro} It goes to ${therapist.name}.`} />
      <div className="flex flex-col gap-4">
        <Panel>
          <Scale label={b.comfortQuestion} ends={comfortScaleEnds} value={comfort} onChange={setComfort} feedback={comfortFeedback.before} />
        </Panel>
        <Panel>
          <BodyMapPicker value={areas} onChange={setAreas} label={b.areasQuestion} />
        </Panel>
        <Panel>
          <label className="block">
            <span className="mb-1.5 block text-[17px] font-semibold">{b.wordsQuestion}</span>
            <textarea className={cx(inputCls, "min-h-24 py-3")} placeholder={b.wordsPlaceholder} />
          </label>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-[17px] font-semibold">{b.hopeQuestion}</span>
            <input className={inputCls} placeholder={b.hopePlaceholder} />
          </label>
        </Panel>
        <SafetyCheck title={b.safetyTitle} askPregnancy={profile.askPregnancy} firstVisitHint answers={answers} onChange={setAnswers} />
        <p className="-mt-1 px-1 text-sm text-ink-soft">
          Your full health check was done on {hc.done}. {therapist.firstName} renews it every {hc.everyMonths} months, so the next one is due in{" "}
          {hc.due}.{" "}
          <Link href="/client/assessment" className="font-semibold text-tape">
            Update it now
          </Link>
        </p>
        <Button disabled={!complete} onClick={() => setSent(true)}>
          {complete ? `Send to ${therapist.firstName}` : "Answer every question to send"}
        </Button>
        <p className="text-sm text-ink-soft">{wellnessDisclaimer}</p>
      </div>
    </div>
  );
}
