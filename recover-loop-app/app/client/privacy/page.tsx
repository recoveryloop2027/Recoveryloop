"use client";

import { useState } from "react";
import { Lock, FileJson, FileText, Trash2 } from "lucide-react";
import { Button, Notice, PageHeader, Panel, SectionTitle, cx } from "@/components/ui";
import { consents, deleteAccountWarning } from "@/copy/wording";

export default function Privacy() {
  const [on, setOn] = useState<Record<string, boolean>>({ DATA_PROCESSING: true, AI_PROCESSING: true, CHECK_INS: true, SHARING: true });
  const [deleting, setDeleting] = useState<"no" | "confirm" | "pending">("no");

  return (
    <>
      <PageHeader title="Privacy and my data" intro="It's your data. Change your choices, download everything, or delete it." />

      <SectionTitle>What you&apos;ve agreed to</SectionTitle>
      <Panel className="mb-8">
        <ul className="divide-y divide-line">
          {consents.map((c) => (
            <li key={c.type} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
              <div>
                <p className="font-semibold">{c.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{c.body}</p>
                {!on[c.type] && c.type === "CHECK_INS" && <p className="mt-1 text-sm font-semibold text-warn">Check-ins are switched off. No more will be sent.</p>}
                {!on[c.type] && c.type === "AI_PROCESSING" && <p className="mt-1 text-sm font-semibold text-warn">Your therapist will type notes. No AI will be used.</p>}
              </div>
              <button
                role="switch"
                aria-checked={on[c.type]}
                aria-label={c.title}
                onClick={() => setOn({ ...on, [c.type]: !on[c.type] })}
                className={cx("relative h-8 w-14 shrink-0 rounded-full transition-colors", on[c.type] ? "bg-tape" : "bg-line")}
              >
                <span className={cx("absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all", on[c.type] ? "left-7" : "left-1")} />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-soft">Agreed 6 Sep 2026, wording version v0.1-draft.</p>
      </Panel>

      <SectionTitle>Download my data</SectionTitle>
      <Panel className="mb-8">
        <p className="mb-4 text-[15px] text-ink-soft">
          Includes everything we hold about you, including your therapist&apos;s private notes, because they&apos;re about you.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="secondary" disabled>
            <FileText size={18} aria-hidden /> Download PDF summary
          </Button>
          <Button variant="secondary" disabled>
            <FileJson size={18} aria-hidden /> Download all data (JSON)
          </Button>
        </div>
        <p className="mt-3 text-sm font-semibold text-tape-deep">Coming soon: downloads switch on when accounts open.</p>
      </Panel>

      <SectionTitle>Delete my account</SectionTitle>
      <Panel className="border-risk/30">
        {deleting === "pending" ? (
          <Notice tone="risk">
            Your account will be deleted on 18 Nov 2026. Changed your mind?{" "}
            <button className="font-semibold underline" onClick={() => setDeleting("no")}>
              Keep my account
            </button>
          </Notice>
        ) : (
          <>
            <p className="text-[15px] text-ink-soft">{deleteAccountWarning}</p>
            {deleting === "confirm" ? (
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button variant="secondary" onClick={() => setDeleting("no")}>
                  Cancel
                </Button>
                <Button variant="danger" onClick={() => setDeleting("pending")}>
                  <Trash2 size={18} aria-hidden /> Yes, delete my account
                </Button>
              </div>
            ) : (
              <Button variant="secondary" className="mt-4 text-risk" onClick={() => setDeleting("confirm")}>
                <Trash2 size={18} aria-hidden /> Delete my account
              </Button>
            )}
          </>
        )}
      </Panel>
      <p className="mt-6 flex items-center gap-2 text-sm text-ink-soft">
        <Lock size={15} aria-hidden /> Your data is stored in the UK.
      </p>
    </>
  );
}
