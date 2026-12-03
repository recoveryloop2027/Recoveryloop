"use client";

import { useState } from "react";
import { CircleCheck, Info, TriangleAlert } from "lucide-react";
import { BodyMapPicker } from "@/components/body-map/body-map-reported";
import { ActivityPicker, Chips, Scale, StepBar, YesNo, useActivities } from "@/components/forms";
import { GenderFields } from "@/components/profile-fields";
import { Button, ButtonLink, Notice, PageHeader, Panel, cx, inputCls } from "@/components/ui";
import { assessment as a, comfortScaleEnds, myActivities, wellnessDisclaimer } from "@/copy/wording";
import { useDemoProfile } from "@/lib/demo-profile";
import { therapist } from "@/lib/mock-data";
import type { SpotKey } from "@/lib/regions";

type Answer = "yes" | "no";

// The client's side of the assessment: the "History" in HOPS. The therapist adds
// Observation, Palpation and Special tests at the session.
export default function Assessment() {
  const profile = useDemoProfile();
  // The pregnancy item is only shown when the client's profile says to ask it.
  const health = a.health.map((g) => ({ ...g, items: g.items.filter((i) => i.id !== "pregnant" || profile.askPregnancy) }));
  const allHealthItems = health.flatMap((g) => g.items);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const [work, setWork] = useState<string[]>([]);
  const activities = useActivities();
  const [level, setLevel] = useState<string[]>([]);

  const [areas, setAreas] = useState<SpotKey[]>([]);
  const [hard, setHard] = useState<{ text: string; score: number | null }[]>(
    Array.from({ length: myActivities.max }, () => ({ text: "", score: null })),
  );
  const named = hard.filter((h) => h.text.trim());
  const [comfort, setComfort] = useState<number | null>(null);
  const [howLong, setHowLong] = useState<string[]>([]);
  const [feels, setFeels] = useState<string[]>([]);
  const [worse, setWorse] = useState<string[]>([]);

  const [answers, setHealth] = useState<Record<string, Answer>>({});
  const [pressure, setPressure] = useState<string[]>([]);
  const [agreed, setAgreed] = useState<Record<string, boolean>>({});

  const healthDone = allHealthItems.every((i) => answers[i.id]);
  const anyYes = allHealthItems.some((i) => answers[i.id] === "yes");
  const urgent = allHealthItems.some((i) => i.urgent && answers[i.id] === "yes");

  const canContinue = [
    work.length > 0 && level.length > 0 && activities.value.length > 0,
    comfort !== null && named.length > 0 && named.every((h) => h.score !== null),
    healthDone,
    pressure.length > 0,
    a.consent.every((c) => agreed[c.id]),
  ][step];

  const next = () => {
    if (step === a.steps.length - 1) setDone(true);
    else setStep(step + 1);
    window.scrollTo({ top: 0 });
  };

  if (done) {
    return (
      <div className="mx-auto max-w-lg py-8 text-center">
        <CircleCheck size={56} className="mx-auto text-good" aria-hidden />
        <h1 className="mt-4 text-[28px] font-semibold">Assessment saved</h1>
        <p className="mt-2 text-ink-soft">
          It&apos;s in your passport. {therapist.firstName} will read it before your session, and you can change it any time.
        </p>
        {anyYes && (
          <div className="mt-5 text-left">
            <Notice tone="info">{a.healthYesNote}</Notice>
          </div>
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href="/client">Back to my passport</ButtonLink>
          <ButtonLink href="/client/before" variant="secondary">
            Get ready for a session
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title={a.title} intro={a.intro} />
      <StepBar steps={a.steps} current={step} />

      <div className="flex flex-col gap-4">
        {step === 0 && (
          <>
            <Panel>
              <GenderFields />
            </Panel>
            <Panel>
              <Chips label="What is your work like?" options={a.workTypes} value={work} onChange={setWork} single />
            </Panel>
            <Panel>
              <ActivityPicker {...activities} />
            </Panel>
            <Panel>
              <Chips label="How often are you active?" options={a.activityLevels} value={level} onChange={setLevel} single />
            </Panel>
          </>
        )}

        {step === 1 && (
          <>
            <Panel>
              <BodyMapPicker value={areas} onChange={setAreas} />
            </Panel>
            <Panel>
              <Scale label="How comfortable do you feel on a normal day?" ends={comfortScaleEnds} value={comfort} onChange={setComfort} />
            </Panel>
            <Panel>
              <h2 className="text-[17px] font-semibold">{myActivities.title}</h2>
              <p className="mt-0.5 mb-4 text-sm text-ink-soft">{myActivities.hint}</p>
              <ul className="flex flex-col gap-5">
                {hard.map((h, i) => (
                  <li key={i} className="rounded-xl border border-line bg-white p-3">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold">Activity {i + 1}</span>
                      <input
                        className={inputCls}
                        maxLength={60}
                        placeholder={i === 0 ? myActivities.placeholder : "Another activity (optional)"}
                        value={h.text}
                        onChange={(e) => setHard(hard.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)))}
                      />
                    </label>
                    {h.text.trim() && (
                      <div className="mt-4">
                        <Scale
                          label={myActivities.rateLabel}
                          ends={myActivities.ends}
                          value={h.score}
                          onChange={(v) => setHard(hard.map((x, j) => (j === i ? { ...x, score: v } : x)))}
                        />
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel>
              <Chips label="How long has it felt like this?" options={a.howLong} value={howLong} onChange={setHowLong} single />
            </Panel>
            <Panel>
              <Chips label="How would you describe it?" options={a.feelsLike} value={feels} onChange={setFeels} />
            </Panel>
            <Panel>
              <Chips label="When is it worse?" options={a.worseWith} value={worse} onChange={setWorse} />
            </Panel>
          </>
        )}

        {step === 2 && (
          <>
            <Notice tone="info">
              <span className="flex items-start gap-2">
                <Info size={18} className="mt-0.5 shrink-0" aria-hidden />
                <span>
                  Every massage therapist asks these before a first session. Your answers are private to you and the
                  therapists you choose.
                </span>
              </span>
            </Notice>
            <Button
              variant="secondary"
              onClick={() => setHealth(Object.fromEntries(allHealthItems.map((i) => [i.id, "no" as Answer])))}
            >
              {a.healthNone}
            </Button>
            {health.map((g) => (
              <Panel key={g.id}>
                <h2 className="text-[17px] font-semibold">{g.title}</h2>
                <p className="mt-0.5 mb-4 text-sm text-ink-soft">{g.why}</p>
                <ul className="flex flex-col gap-4">
                  {g.items.map((i) => (
                    <li key={i.id}>
                      <YesNo text={i.text} value={answers[i.id]} onChange={(v) => setHealth({ ...answers, [i.id]: v })} />
                    </li>
                  ))}
                </ul>
              </Panel>
            ))}
            {urgent && (
              <div role="alert" className="rounded-2xl border-2 border-risk bg-risk-wash p-4">
                <p className="flex items-start gap-2 font-semibold text-risk">
                  <TriangleAlert size={20} className="mt-0.5 shrink-0" aria-hidden /> {a.healthUrgent.title}
                </p>
                <p className="mt-2 text-[15px]">{a.healthUrgent.body}</p>
              </div>
            )}
            {anyYes && !urgent && <Notice tone="warn">{a.healthYesNote}</Notice>}
          </>
        )}

        {step === 3 && (
          <>
            <Panel>
              <label className="block">
                <span className="mb-1.5 block text-[17px] font-semibold">What is your main goal?</span>
                <textarea className={cx(inputCls, "min-h-24 py-3")} placeholder={a.goalPlaceholder} />
              </label>
            </Panel>
            <Panel>
              <Chips label="What pressure do you prefer?" options={a.pressure} value={pressure} onChange={setPressure} single />
            </Panel>
            <Panel>
              <label className="block">
                <span className="mb-1.5 block text-[17px] font-semibold">Any areas you&apos;d like left alone? (optional)</span>
                <input className={inputCls} placeholder={a.avoidPlaceholder} />
              </label>
            </Panel>
          </>
        )}

        {step === 4 && (
          <Panel>
            <h2 className="text-[17px] font-semibold">Please confirm</h2>
            <p className="mt-0.5 mb-4 text-sm text-ink-soft">{a.consentNote}</p>
            <ul className="flex flex-col gap-3">
              {a.consent.map((c) => (
                <li key={c.id}>
                  <label className="flex min-h-11 items-start gap-3 rounded-xl border border-line bg-white p-3">
                    <input
                      type="checkbox"
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[#2d4fc4]"
                      checked={!!agreed[c.id]}
                      onChange={(e) => setAgreed({ ...agreed, [c.id]: e.target.checked })}
                    />
                    <span className="text-[15px]">{c.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          </Panel>
        )}

        <div className="flex gap-3">
          {step > 0 && (
            <Button variant="secondary" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          )}
          <Button className="flex-1" disabled={!canContinue} onClick={next}>
            {step === a.steps.length - 1 ? "Save my assessment" : "Continue"}
          </Button>
        </div>
        <p className="text-sm text-ink-soft">{wellnessDisclaimer}</p>
      </div>
    </div>
  );
}
