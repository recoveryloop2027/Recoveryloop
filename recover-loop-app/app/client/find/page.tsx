"use client";

import { useState } from "react";
import { BadgeCheck, CircleCheck, Lightbulb, MapPin, Send } from "lucide-react";
import { ReleaseTag, SpecNote } from "@/components/release";
import { Button, Notice, PageHeader, Panel, Pill, SectionTitle, cx, inputCls } from "@/components/ui";
import { directory, suggestions } from "@/lib/mock-extra";

const skills = ["All", "Sports massage", "Deep tissue", "Myofascial release", "Running", "Cycling", "Physical jobs"];

export default function FindTherapist() {
  const [skill, setSkill] = useState("All");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const list = directory.filter((d) => skill === "All" || d.specialisms.includes(skill));

  return (
    <>
      <PageHeader title="Find a therapist" intro="Moved city or need a different skill? Send your passport to a verified therapist, so you don't start from scratch." />
      <SpecNote ids="PE3, PE4" release="v2">
        Directory in 2028; suggestions from 2029. No paid ranking, no star ratings, no booking fees.
      </SpecNote>

      {sentTo && (
        <div className="mb-6">
          <Notice tone="good">
            <span className="flex items-start gap-2">
              <CircleCheck size={18} className="mt-0.5 shrink-0" aria-hidden />
              Passport sent to {sentTo} for 30 days. Maya Okafor will be credited for referring you, and you can end access any time in Sharing.
            </span>
          </Notice>
        </div>
      )}

      <section id="suggested" className="mb-8 scroll-mt-24">
        <SectionTitle action={<ReleaseTag release="Later" />}>Suggested for you</SectionTitle>
        <p className="-mt-2 mb-3 text-sm text-ink-soft">Based on your areas, goals and activity, and on how similar clients felt with each therapist. You choose.</p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {suggestions.map((s) => (
            <li key={s.name} className="rounded-2xl border border-line bg-paper p-4">
              <p className="font-semibold">{s.name}</p>
              <p className="mt-2 flex items-start gap-2 text-sm text-ink-soft">
                <Lightbulb size={16} className="mt-0.5 shrink-0 text-tape" aria-hidden />
                <span>
                  <span className="font-semibold text-ink">Why suggested: </span>
                  {s.why}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <SectionTitle action={<ReleaseTag release="v2" />}>All verified therapists</SectionTitle>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative sm:w-56">
          <span className="sr-only">Town or postcode</span>
          <MapPin size={18} className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input className={cx(inputCls, "pl-10")} defaultValue="Leeds" />
        </label>
        <div className="-mx-4 flex gap-2 no-scrollbar overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {skills.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={skill === s}
              onClick={() => setSkill(s)}
              className={cx("min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold", skill === s ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink-soft")}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <ul className="flex flex-col gap-3">
        {list.map((d) => (
          <li key={d.name}>
            <Panel className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="flex items-center gap-2 text-[17px] font-semibold">
                  {d.name} <BadgeCheck size={18} className="text-good" aria-label="Verified" />
                </p>
                <p className="text-sm text-ink-soft">
                  {d.business} · {d.distance} · {d.level}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {d.specialisms.map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>
              </div>
              <Button variant="secondary" className="shrink-0" onClick={() => setSentTo(d.name)}>
                <Send size={17} aria-hidden /> Send my passport
              </Button>
            </Panel>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink-soft">Sorted by distance, then by name. Nobody can pay to appear higher.</p>
    </>
  );
}
