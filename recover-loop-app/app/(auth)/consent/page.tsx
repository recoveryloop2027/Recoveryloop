"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { PublicFrame } from "@/components/public-frame";
import { Button, ButtonLink, Notice, Panel, cx } from "@/components/ui";
import { consents, consentVersion, wellnessDisclaimer } from "@/copy/wording";

type Answer = "yes" | "no" | null;

export default function Consent() {
  const asked = consents.filter((c) => c.when === "now");
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [done, setDone] = useState(false);
  const allAnswered = asked.every((c) => answers[c.type]);
  const dataNo = answers.DATA_PROCESSING === "no";

  if (done) {
    return (
      <PublicFrame>
        <Panel className="mt-6 text-center">
          <CircleCheck size={52} className="mx-auto text-good" aria-hidden />
          <h1 className="mt-4 text-2xl font-semibold">Your passport is ready</h1>
          <p className="mt-2 text-ink-soft">You can change these choices any time in Privacy.</p>
          <ButtonLink href="/client" className="mt-6">
            Open my passport
          </ButtonLink>
        </Panel>
      </PublicFrame>
    );
  }

  return (
    <PublicFrame width="max-w-2xl">
      <h1 className="mt-2 text-[28px] font-semibold">Your choices</h1>
      <p className="mt-1 mb-6 text-ink-soft">
        Each one is separate. Say yes or no to each. Nothing is chosen for you.
      </p>
      <div className="flex flex-col gap-4">
        {asked.map((c) => (
          <Panel key={c.type}>
            <h2 className="text-lg font-semibold">{c.title}</h2>
            <p className="mt-1 text-[15px] text-ink-soft">{c.body}</p>
            <div className="mt-4 grid grid-cols-2 gap-2" role="radiogroup" aria-label={c.title}>
              {(["yes", "no"] as const).map((v) => (
                <button
                  key={v}
                  role="radio"
                  aria-checked={answers[c.type] === v}
                  onClick={() => setAnswers({ ...answers, [c.type]: v })}
                  className={cx(
                    "min-h-12 rounded-xl border text-[15px] font-semibold",
                    answers[c.type] === v ? "border-ink bg-ink text-white" : "border-line bg-white",
                  )}
                >
                  {v === "yes" ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </Panel>
        ))}
        <p className="text-sm text-ink-soft">
          We&apos;ll ask about sharing the first time you share your passport. Wording version {consentVersion}.
        </p>
        {dataNo && <Notice tone="warn">Without this, we can&apos;t keep your passport. Your therapist can still treat you as usual.</Notice>}
        <Button disabled={!allAnswered || dataNo} onClick={() => setDone(true)}>
          Save my choices
        </Button>
        <p className="text-sm text-ink-soft">{wellnessDisclaimer}</p>
      </div>
    </PublicFrame>
  );
}
