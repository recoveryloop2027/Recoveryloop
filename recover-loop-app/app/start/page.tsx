"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { Chips, StepBar } from "@/components/forms";
import { PublicFrame } from "@/components/public-frame";
import { SpecNote } from "@/components/release";
import { Button, ButtonLink, Field, Notice, cx, inputCls } from "@/components/ui";

const steps = ["About you", "Areas of tension", "Your history", "Invite your therapist"] as const;

export default function SelfStart() {
  const [step, setStep] = useState(0);
  const [activities, setActivities] = useState<string[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  return (
    <PublicFrame>
      <h1 className="mt-2 text-[28px] leading-tight font-semibold">Start your Recovery Passport</h1>
      <p className="mt-2 mb-5 text-ink-soft">No therapist needed yet. Takes about 5 minutes, and it&apos;s free.</p>
      <SpecNote ids="PP6" release="v1">Self-start passports from the 2027 launch.</SpecNote>

      {done ? (
        <div className="rounded-2xl border border-line bg-paper p-6 text-center">
          <CircleCheck size={44} className="mx-auto text-good" aria-hidden />
          <h2 className="mt-3 text-xl font-semibold">Your passport is ready</h2>
          <p className="mt-2 text-ink-soft">We&apos;ve sent your invite. When your therapist joins, their approved session summaries appear next to what you added.</p>
          <ButtonLink href="/client" className="mt-5">
            Open my passport
          </ButtonLink>
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-paper p-5">
          <StepBar steps={steps} current={step} />

          {step === 0 && (
            <div className="flex flex-col gap-5">
              <Chips label="What do you do?" options={["Running", "Gym", "Cycling", "Team sport", "Physical job", "Desk job", "On my feet all day"]} value={activities} onChange={setActivities} />
              <Field label="Your goal, in your own words">
                <input className={inputCls} placeholder="For example: run a half marathon without calf tightness" />
              </Field>
            </div>
          )}
          {step === 1 && (
            <Chips
              label="Where do you feel tension?"
              options={["Neck", "Shoulders", "Upper back", "Lower back", "Hips", "Hamstrings", "Calves", "Knees", "Feet"]}
              value={areas}
              onChange={setAreas}
            />
          )}
          {step === 2 && (
            <div className="flex flex-col gap-4">
              <Field label="Anything from the past worth knowing? (optional)" hint="Shown as “added by you”, separate from anything a therapist approves.">
                <textarea className={cx(inputCls, "min-h-28 py-3")} placeholder="For example: left calf strain in 2024" />
              </Field>
              <Notice>Please only add your own information, not anyone else&apos;s.</Notice>
            </div>
          )}
          {step === 3 && (
            <div className="flex flex-col gap-4">
              <p className="text-[15px]">Invite your therapist. They can use Recovery Loop with you and their other clients. Free 30-day trial.</p>
              <Field label="Therapist's name">
                <input className={inputCls} placeholder="Maya Okafor" />
              </Field>
              <Field label="Their email or mobile">
                <input className={inputCls} placeholder="maya@example.com" />
              </Field>
              <button type="button" onClick={() => setDone(true)} className="self-start text-sm font-semibold text-tape underline underline-offset-2">
                Skip for now
              </button>
            </div>
          )}

          <div className="mt-6 flex gap-3">
            {step > 0 && (
              <Button variant="secondary" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            )}
            <Button className="flex-1" onClick={() => (step < steps.length - 1 ? setStep(step + 1) : setDone(true))}>
              {step < steps.length - 1 ? "Continue" : "Send invite"}
            </Button>
          </div>
        </div>
      )}
    </PublicFrame>
  );
}
