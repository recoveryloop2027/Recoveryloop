"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { PublicFrame } from "@/components/public-frame";
import { SpecNote } from "@/components/release";
import { Button, ButtonLink, Field, Notice, cx, inputCls } from "@/components/ui";

export default function AddCoCareNote() {
  const [sent, setSent] = useState(false);

  return (
    <PublicFrame>
      <h1 className="mt-2 text-[28px] leading-tight font-semibold">Add a note to Sam&apos;s passport</h1>
      <p className="mt-2 mb-5 text-ink-soft">Free professional account for Dr Lucy Ward (Physio).</p>
      <SpecNote ids="IM5" release="v1">Co-care notes, shown here as a preview.</SpecNote>

      {sent ? (
        <div className="rounded-2xl border border-line bg-paper p-6 text-center">
          <CircleCheck size={44} className="mx-auto text-good" aria-hidden />
          <h2 className="mt-3 text-xl font-semibold">Sent to Sam for approval</h2>
          <p className="mt-2 text-ink-soft">
            You are a new author, so Sam needs to allow your notes first. Once allowed, the note shows in Sam&apos;s timeline under your name.
          </p>
          <ButtonLink href="/share/demo" variant="secondary" className="mt-5">
            Back to the passport
          </ButtonLink>
        </div>
      ) : (
        <div className="flex flex-col gap-4 rounded-2xl border border-line bg-paper p-5">
          <Notice>Your professional details are checked before your first note is shown.</Notice>
          <Field label="Your registration" hint="For example HCPC number for physios, or your insurer for trainers.">
            <input className={inputCls} defaultValue="HCPC PH123456" />
          </Field>
          <Field label="Your note" hint="Plain English. Sam and, if Sam allows, Maya Okafor will read it.">
            <textarea
              className={cx(inputCls, "min-h-36 py-3")}
              defaultValue="Saw Sam for a running assessment. Calf strength on the left is a little lower than the right. I've given a calf-raise programme, 3 times a week."
            />
          </Field>
          <p className="text-sm text-ink-soft">Only you can edit this note later. Maya Okafor is told when it is added.</p>
          <Button onClick={() => setSent(true)}>Add note</Button>
        </div>
      )}
    </PublicFrame>
  );
}
