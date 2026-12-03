"use client";

import { useState } from "react";
import { BodyMap } from "@/components/body-map/body-map";
import { ActivityPicker, Chips, useActivities } from "@/components/forms";
import { GenderFields } from "@/components/profile-fields";
import { Button, Field, PageHeader, Panel, cx, inputCls } from "@/components/ui";
import { assessment } from "@/copy/wording";
import { passportOwner } from "@/lib/mock-data";

export default function Profile() {
  const activities = useActivities(passportOwner.activities);
  const [work, setWork] = useState<string[]>(["Mostly sitting"]);
  return (
    <>
      <PageHeader title="About me" intro="Helps anyone you share your passport with understand what you do." />
      <div className="grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Panel>
          <div className="flex flex-col gap-6">
            <GenderFields />
            <ActivityPicker {...activities} />
            <Chips label="What is your work like?" options={assessment.workTypes} value={work} onChange={setWork} single />
            <Field label="My goal">
              <textarea className={cx(inputCls, "min-h-24 py-3")} defaultValue={passportOwner.goals} />
            </Field>
            <Field label="How active are you in a typical week?">
              <select className={inputCls} defaultValue="4–5 sessions a week">
                <option>1–2 sessions a week</option>
                <option>3 sessions a week</option>
                <option>4–5 sessions a week</option>
                <option>6 or more sessions a week</option>
              </select>
            </Field>
            <Field label="Past injuries (optional)" hint="Only add what you're happy for your care team to see.">
              <textarea className={cx(inputCls, "min-h-20 py-3")} defaultValue={passportOwner.history} />
            </Field>
            <Button className="self-start">Save</Button>
          </div>
        </Panel>
        <div className="lg:sticky lg:top-6 lg:self-start">
          <p className="mb-2 text-sm font-semibold">Your body map figure</p>
          <BodyMap initialView="front" className="h-[380px]" hint={false} />
          <p className="mt-2 text-sm text-ink-soft">Changes as you pick a figure. Every area stays in the same place.</p>
        </div>
      </div>
    </>
  );
}
