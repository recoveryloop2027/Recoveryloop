"use client";

import { useState } from "react";
import { Stethoscope, UserRound } from "lucide-react";
import { SpecNote } from "@/components/release";
import { Notice, PageHeader, Panel, Pill, SectionTitle } from "@/components/ui";
import { coCareNotes } from "@/lib/mock-extra";

export default function CareTeam() {
  const [allowed, setAllowed] = useState<Record<string, boolean>>(Object.fromEntries(coCareNotes.map((n) => [n.id, n.sharedWithTherapist])));
  const [approvedNew, setApprovedNew] = useState<boolean | null>(null);

  return (
    <>
      <PageHeader title="Your care team" intro="Everyone who works with you, in one place. Each note shows who wrote it." />
      <SpecNote ids="IM5" release="v1">Co-care notes, shown here as a preview.</SpecNote>

      {approvedNew === null && (
        <Panel className="mb-6 border-tape">
          <SectionTitle>New request</SectionTitle>
          <p className="-mt-1 text-[15px]">
            <strong>Dr Lucy Ward (Physio)</strong> would like to add notes to your passport. Only you decide who can read them.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => setApprovedNew(true)} className="min-h-11 rounded-xl bg-tape px-4 font-semibold text-white">
              Allow
            </button>
            <button type="button" onClick={() => setApprovedNew(false)} className="min-h-11 rounded-xl border border-line px-4 font-semibold">
              Not now
            </button>
          </div>
        </Panel>
      )}
      {approvedNew !== null && (
        <div className="mb-6">
          <Notice tone={approvedNew ? "good" : "info"}>
            {approvedNew ? "Dr Lucy Ward can now add notes. You can remove this at any time." : "No problem. Dr Lucy Ward can still read what you shared."}
          </Notice>
        </div>
      )}

      <SectionTitle>Who works with you</SectionTitle>
      <ul className="mb-8 grid gap-3 sm:grid-cols-3">
        {[
          ["Maya Okafor", "Sports massage therapist", "Your therapist since Sep 2026"],
          ["Dr Lucy Ward", "Physio", "Shared until 2 Dec 2026"],
          ["Josh Bennett", "Personal trainer", "Access ended 27 Oct 2026"],
        ].map(([name, role, detail]) => (
          <li key={name} className="rounded-2xl border border-line bg-paper p-4">
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-ink-soft">{role}</p>
            <p className="mt-2 text-sm">{detail}</p>
          </li>
        ))}
      </ul>

      <SectionTitle>Notes from your care team</SectionTitle>
      <ul className="flex flex-col gap-4">
        {coCareNotes.map((n) => (
          <li key={n.id}>
            <Panel>
              <div className="flex flex-wrap items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-tape-wash text-tape">
                  {n.role === "Physio" ? <Stethoscope size={17} aria-hidden /> : <UserRound size={17} aria-hidden />}
                </span>
                <span className="font-semibold">{n.author}</span>
                <Pill>{n.role}</Pill>
                <span className="text-sm text-ink-soft">{n.date}</span>
              </div>
              <p className="mt-3 text-[15px]">{n.text}</p>
              <label className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-3 text-[15px]">
                <span>Maya Okafor can read this note</span>
                <input
                  type="checkbox"
                  checked={allowed[n.id]}
                  onChange={(e) => setAllowed({ ...allowed, [n.id]: e.target.checked })}
                  className="h-6 w-6 shrink-0 accent-[#2d4fc4]"
                />
              </label>
            </Panel>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink-soft">Only the author can edit a note. Your therapist&apos;s private notes are never shown here.</p>
    </>
  );
}
