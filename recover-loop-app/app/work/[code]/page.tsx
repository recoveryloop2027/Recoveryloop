"use client";

import { useState } from "react";
import { CircleCheck, ShieldCheck } from "lucide-react";
import { Chips, Scale, StepBar } from "@/components/forms";
import { PublicFrame } from "@/components/public-frame";
import { SpecNote } from "@/components/release";
import { Button, ButtonLink, Field, Notice, inputCls } from "@/components/ui";
import { comfortQuestion, comfortScaleEnds } from "@/copy/wording";
import { employer } from "@/lib/mock-extra";

const steps = ["Join", "Your work", "How it feels"] as const;

export default function WorkerJoin() {
  const [step, setStep] = useState(0);
  const [tasks, setTasks] = useState<string[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [comfort, setComfort] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  return (
    <PublicFrame>
      <p className="mt-2 text-sm font-semibold text-tape">{employer.name} · code {employer.code}</p>
      <h1 className="mt-1 text-[28px] leading-tight font-semibold">Your free Recovery Passport</h1>
      <p className="mt-2 mb-5 text-ink-soft">Part of the {employer.programme.toLowerCase()} at your site.</p>
      <SpecNote ids="EM1, AS5" release="v1">Worker sign-up and baseline survey from September 2027.</SpecNote>

      {done ? (
        <div className="rounded-2xl border border-line bg-paper p-6 text-center">
          <CircleCheck size={44} className="mx-auto text-good" aria-hidden />
          <h2 className="mt-3 text-xl font-semibold">You&apos;re in</h2>
          <p className="mt-2 text-ink-soft">Book a slot on the next on-site day from your passport. Your passport stays yours if you change jobs.</p>
          <ButtonLink href="/client" className="mt-5">
            Open my passport
          </ButtonLink>
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-paper p-5">
          <StepBar steps={steps} current={step} />

          {step === 0 && (
            <div className="flex flex-col gap-4">
              <Notice tone="good">
                <span className="flex items-start gap-2">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0" aria-hidden />
                  Your employer will never see your answers. They only see group totals for 20 or more people.
                </span>
              </Notice>
              <Field label="Your first name">
                <input className={inputCls} placeholder="First name" />
              </Field>
              <Field label="Email or mobile" hint="We send a sign-in link. No password.">
                <input className={inputCls} placeholder="you@example.com" />
              </Field>
            </div>
          )}
          {step === 1 && (
            <div className="flex flex-col gap-5">
              <p className="text-sm text-ink-soft">Voluntary short survey, under 4 minutes. Skip anything you like.</p>
              <Chips label="What does your work involve?" options={["Lifting", "Kneeling", "Overhead work", "Driving", "On my feet all day", "Using tools"]} value={tasks} onChange={setTasks} />
              <Chips label="Where do you feel tension after a shift?" options={["Neck", "Shoulders", "Lower back", "Wrists and forearms", "Knees", "Feet"]} value={areas} onChange={setAreas} />
            </div>
          )}
          {step === 2 && <Scale label={comfortQuestion} ends={comfortScaleEnds} value={comfort} onChange={setComfort} />}

          <div className="mt-6 flex gap-3">
            {step > 0 && (
              <Button variant="secondary" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            )}
            <Button className="flex-1" onClick={() => (step < steps.length - 1 ? setStep(step + 1) : setDone(true))}>
              {step === 0 ? "Join" : step < steps.length - 1 ? "Continue" : "Finish"}
            </Button>
          </div>
          {step > 0 && (
            <button type="button" onClick={() => setDone(true)} className="mt-3 w-full text-center text-sm font-semibold text-ink-soft underline underline-offset-2">
              Skip the survey
            </button>
          )}
        </div>
      )}
    </PublicFrame>
  );
}
