"use client";

import { useState } from "react";
import { Camera, CircleCheck, FileUp, Sparkles } from "lucide-react";
import { ReleaseTag, SpecNote } from "@/components/release";
import { Button, Field, Notice, PageHeader, Panel, SectionTitle, cx, inputCls } from "@/components/ui";

const suggested = [
  { field: "Date", value: "14 Mar 2025" },
  { field: "Areas", value: "Left calf (moderate), right calf (light)" },
  { field: "Techniques", value: "Sports massage, stretching" },
  { field: "Home care", value: "Foam roll calves after runs" },
];

export default function ImportNotes() {
  const [source, setSource] = useState<"pdf" | "photo">("pdf");
  const [read, setRead] = useState(false);
  const [approved, setApproved] = useState(false);

  return (
    <>
      <PageHeader title="Import past notes" intro="Bring old session notes into a client's record, so their history starts from day one." />
      <SpecNote ids="PP8 (b, c)" release="v2">PDF exports in 2028; photos of paper notes later. Nothing enters the passport until you approve it.</SpecNote>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>1. Choose the notes</SectionTitle>
          <div className="mb-4 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Source">
            {(
              [
                ["pdf", "PDF export", FileUp, "v2"],
                ["photo", "Photo of paper notes", Camera, "Later"],
              ] as const
            ).map(([id, label, Icon, rel]) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={source === id}
                onClick={() => {
                  setSource(id);
                  setRead(false);
                  setApproved(false);
                }}
                className={cx("flex min-h-20 flex-col items-start justify-center gap-1 rounded-xl border p-3 text-left", source === id ? "border-tape bg-tape-wash/60" : "border-line bg-white")}
              >
                <span className="flex items-center gap-2 font-semibold">
                  <Icon size={18} aria-hidden /> {label}
                </span>
                <ReleaseTag release={rel} />
              </button>
            ))}
          </div>
          <Field label="Client">
            <select className={inputCls} defaultValue="Sam Patel">
              <option>Sam Patel</option>
              <option>Hannah Clarke</option>
            </select>
          </Field>
          <div className="mt-4 rounded-xl border border-dashed border-line p-4 text-center text-sm text-ink-soft">
            {source === "pdf" ? "sam-patel-notes-fresha-2025.pdf (3 sessions)" : "IMG_2041.jpg (1 page of handwritten notes)"}
          </div>
          <Button className="mt-4 w-full" onClick={() => setRead(true)}>
            <Sparkles size={18} aria-hidden /> Read the notes
          </Button>
        </Panel>

        <Panel>
          <SectionTitle>2. Check and approve</SectionTitle>
          {!read ? (
            <p className="text-sm text-ink-soft">The AI suggests structured fields for you to check. Nothing is saved yet.</p>
          ) : approved ? (
            <Notice tone="good">
              <span className="flex items-start gap-2">
                <CircleCheck size={18} className="mt-0.5 shrink-0" aria-hidden />
                Added to Sam&apos;s record, labelled &ldquo;imported from {source === "pdf" ? "Fresha PDF" : "paper notes"}, 19 Nov 2026&rdquo;.
              </span>
            </Notice>
          ) : (
            <>
              <p className="mb-3 text-sm text-ink-soft">Session 1 of 3. Edit anything that looks wrong.</p>
              <div className="flex flex-col gap-3">
                {suggested.map((s) => (
                  <Field key={s.field} label={s.field}>
                    <input className={inputCls} defaultValue={s.value} />
                  </Field>
                ))}
              </div>
              <Button className="mt-4 w-full" onClick={() => setApproved(true)}>
                Approve and add
              </Button>
            </>
          )}
        </Panel>
      </div>
    </>
  );
}
