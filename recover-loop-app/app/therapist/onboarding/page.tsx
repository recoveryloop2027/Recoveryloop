"use client";

import { useState } from "react";
import { Clock, FileCheck2, Upload } from "lucide-react";
import { DemoBar, Logo } from "@/components/app-shell";
import { Button, ButtonLink, Field, Notice, Panel, cx, inputCls } from "@/components/ui";
import { therapist } from "@/lib/mock-data";

const specialisms = ["Sports massage", "Deep tissue", "Remedial massage", "Pregnancy massage", "Running recovery", "Cycling recovery", "Desk-based tension"];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<string[]>(["Sports massage", "Deep tissue"]);
  const [docs, setDocs] = useState({ qualification: false, insurance: false });
  const [agreed, setAgreed] = useState(false);
  const labels = ["Your business", "Documents", "Check"];

  return (
    <div className="min-h-screen">
      <DemoBar />
      <header className="mx-auto flex max-w-2xl items-center justify-between px-5 py-5">
        <Logo />
      </header>
      <main className="mx-auto max-w-2xl px-5 pb-16">
        <ol className="mb-6 grid grid-cols-3 gap-2" aria-label="Sign-up steps">
          {labels.map((l, i) => (
            <li key={l}>
              <div className={cx("h-1.5 rounded-full", i <= step ? "bg-tape" : "bg-line")} />
              <span className={cx("mt-2 block text-sm font-semibold", i === step ? "text-ink" : "text-ink-soft")}>
                {i + 1}. {l}
              </span>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <Panel>
            <h1 className="text-[26px] font-semibold">Set up your practice</h1>
            <p className="mt-1 mb-6 text-ink-soft">This is what your clients will see on their passport and check-ins.</p>
            <div className="flex flex-col gap-4">
              <Field label="Your name">
                <input className={inputCls} defaultValue={therapist.name} />
              </Field>
              <Field label="Business name">
                <input className={inputCls} defaultValue={therapist.business} />
              </Field>
              <Field label="City">
                <input className={inputCls} defaultValue="Birmingham" />
              </Field>
              <Field label="Booking link" hint="Paste the link clients use to book with you, for example on Fresha or MassageHub.">
                <input className={inputCls} placeholder="https://" defaultValue={therapist.bookingUrl} />
              </Field>
              <fieldset>
                <legend className="mb-2 text-[15px] font-semibold">What do you specialise in?</legend>
                <div className="flex flex-wrap gap-2">
                  {specialisms.map((s) => {
                    const on = chosen.includes(s);
                    return (
                      <button
                        type="button"
                        key={s}
                        aria-pressed={on}
                        onClick={() => setChosen(on ? chosen.filter((x) => x !== s) : [...chosen, s])}
                        className={cx("min-h-10 rounded-full border px-3.5 text-sm font-medium", on ? "border-tape bg-tape-wash text-tape-deep" : "border-line bg-white text-ink-soft")}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <Button onClick={() => setStep(1)}>Continue</Button>
            </div>
          </Panel>
        )}

        {step === 1 && (
          <Panel>
            <h1 className="text-[26px] font-semibold">Upload your documents</h1>
            <p className="mt-1 mb-6 text-ink-soft">We check these before you can invite real clients. It usually takes one working day.</p>
            <div className="flex flex-col gap-3">
              {(
                [
                  ["qualification", "Qualification certificate", "For example, Level 4 Sports Massage"],
                  ["insurance", "Insurance certificate", "Must cover sports or massage therapy"],
                ] as const
              ).map(([key, title, hint]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDocs({ ...docs, [key]: true })}
                  className={cx(
                    "flex min-h-20 items-center gap-4 rounded-2xl border-2 border-dashed p-4 text-left",
                    docs[key] ? "border-good bg-good-wash/50" : "border-line bg-white hover:border-tape",
                  )}
                >
                  {docs[key] ? <FileCheck2 className="text-good" aria-hidden /> : <Upload className="text-tape" aria-hidden />}
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="text-sm text-ink-soft">{docs[key] ? `${key}-certificate.pdf uploaded` : hint}</span>
                  </span>
                </button>
              ))}
              <Field label="Insurance expiry date">
                <input type="date" className={inputCls} defaultValue="2027-03-14" />
              </Field>
            </div>
            <div className="mt-5 rounded-xl border border-line bg-white p-4">
              <h2 className="font-semibold">Data agreement</h2>
              <p className="mt-1 text-sm text-ink-soft">
                In short: your private notes stay yours and we only process them for you. Your clients hold their own
                passport copy. You normally need your own ICO registration as a therapist.
              </p>
              <label className="mt-3 flex min-h-11 items-start gap-3">
                <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-[#2d4fc4]" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                <span className="text-[15px]">I accept the data processing agreement (version 0.1 draft).</span>
              </label>
            </div>
            <div className="mt-6 flex gap-3">
              <Button variant="secondary" onClick={() => setStep(0)}>
                Back
              </Button>
              <Button className="flex-1" disabled={!docs.qualification || !docs.insurance || !agreed} onClick={() => setStep(2)}>
                Send for checking
              </Button>
            </div>
          </Panel>
        )}

        {step === 2 && (
          <Panel className="text-center">
            <Clock size={44} className="mx-auto text-warn" aria-hidden />
            <h1 className="mt-4 text-[26px] font-semibold">We&apos;re checking your documents</h1>
            <p className="mx-auto mt-2 max-w-md text-ink-soft">
              We&apos;ll email you when you&apos;re verified, usually within one working day. Meanwhile you can explore the app with
              practice clients.
            </p>
            <div className="mx-auto mt-5 max-w-md text-left">
              <Notice tone="warn">Until you&apos;re verified, you can&apos;t invite real clients.</Notice>
            </div>
            <ButtonLink href="/therapist" className="mt-6">
              Explore with practice clients
            </ButtonLink>
          </Panel>
        )}
      </main>
    </div>
  );
}
