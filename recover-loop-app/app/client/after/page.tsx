"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { Scale } from "@/components/forms";
import { Button, ButtonLink, PageHeader, Panel, cx, inputCls } from "@/components/ui";
import { afterSession as a, comfortFeedback, comfortScaleEnds, wellnessDisclaimer } from "@/copy/wording";
import { sessions, therapist } from "@/lib/mock-data";

// Step 3 of a session's journey: straight after, the client says how it went.
export default function AfterSession() {
  const latest = sessions[0];
  const [rating, setRating] = useState<number | null>(null);
  const [comfort, setComfort] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="mx-auto max-w-lg py-8 text-center">
        <CircleCheck size={56} className="mx-auto text-good" aria-hidden />
        <h1 className="mt-4 text-[28px] font-semibold">Thanks, that&apos;s saved</h1>
        <p className="mt-2 text-ink-soft">
          {therapist.firstName} chose to check in with you on{" "}
          {latest.followUps.map((f) => `day ${f.day} (${f.date})`).join(", ")}. Each one takes under a minute.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href="/client/history">See this session</ButtonLink>
          <ButtonLink href="/client" variant="secondary">
            Back to my passport
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title={a.title} intro={`${a.intro} Session with ${latest.therapist} on ${latest.date}.`} />
      <div className="flex flex-col gap-4">
        <Panel>
          <fieldset>
            <legend className="mb-3 text-[17px] font-semibold">{a.ratingQuestion}</legend>
            <div className="grid gap-2 sm:grid-cols-5" role="radiogroup">
              {a.ratingLabels.map((l, i) => (
                <button
                  key={l}
                  type="button"
                  role="radio"
                  aria-checked={rating === i + 1}
                  onClick={() => setRating(i + 1)}
                  className={cx(
                    "min-h-12 rounded-xl border px-2 text-[15px] font-semibold",
                    rating === i + 1 ? "border-tape bg-tape text-white" : "border-line bg-white",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </fieldset>
        </Panel>
        <Panel>
          <Scale label={a.comfortQuestion} ends={comfortScaleEnds} value={comfort} onChange={setComfort} feedback={comfortFeedback.after} />
          <p className="mt-3 text-sm text-ink-soft">Before the session you said {latest.before.comfort} out of 10.</p>
        </Panel>
        <Panel>
          <label className="block">
            <span className="mb-1.5 block text-[17px] font-semibold">{a.wordsQuestion}</span>
            <textarea className={cx(inputCls, "min-h-24 py-3")} placeholder={a.wordsPlaceholder} />
          </label>
        </Panel>
        <Button disabled={rating === null || comfort === null} onClick={() => setSent(true)}>
          Save my answers
        </Button>
        <p className="text-sm text-ink-soft">{wellnessDisclaimer}</p>
      </div>
    </div>
  );
}
