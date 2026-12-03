"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Bar, SpecNote } from "@/components/release";
import { Button, Field, Notice, PageHeader, Panel, Pill, SectionTitle, inputCls } from "@/components/ui";
import { clients } from "@/lib/mock-data";
import { team } from "@/lib/mock-extra";

export default function Team() {
  const [shareInStudio, setShareInStudio] = useState(false);
  const [handedOver, setHandedOver] = useState(false);

  return (
    <>
      <PageHeader title="Edgbaston Sports Massage team" intro="Studio plan: 3 seats included, £15 for each extra seat." />
      <SpecNote ids="TR9" release="v2">Studio accounts from 2028, £59 a month.</SpecNote>

      <Panel className="mb-6">
        <SectionTitle
          action={
            <Button variant="secondary" className="min-h-10 text-sm">
              <UserPlus size={17} aria-hidden /> Add a seat
            </Button>
          }
        >
          Team figures
        </SectionTitle>
        <ul className="divide-y divide-line">
          {team.map((t) => (
            <li key={t.name} className="grid gap-3 py-3 sm:grid-cols-[1.2fr_1fr_1fr] sm:items-center">
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-ink-soft">
                  {t.role} · {t.clients} clients
                </p>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-sm">
                  <span>Rebooked</span>
                  <span className="font-semibold">{t.rebookPct}%</span>
                </div>
                <Bar value={t.rebookPct} />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-sm">
                  <span>Check-ins answered</span>
                  <span className="font-semibold">{t.responsePct}%</span>
                </div>
                <Bar value={t.responsePct} tone="good" />
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>Hand over a client</SectionTitle>
          <div className="flex flex-col gap-4">
            <Field label="Client">
              <select className={inputCls} defaultValue="c2">
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="To">
              <select className={inputCls} defaultValue="Daniel Price">
                {team.slice(1).map((t) => (
                  <option key={t.name}>{t.name}</option>
                ))}
              </select>
            </Field>
            <Button onClick={() => setHandedOver(true)}>Hand over</Button>
            {handedOver && <Notice tone="good">Handed over. The client is told who their new therapist is. Your private notes stay with you.</Notice>}
          </div>
        </Panel>

        <Panel>
          <SectionTitle>Studio policy</SectionTitle>
          <label className="flex items-center justify-between gap-4 text-[15px]">
            <span>Team members can read each other&apos;s private notes</span>
            <input type="checkbox" checked={shareInStudio} onChange={(e) => setShareInStudio(e.target.checked)} className="h-6 w-6 shrink-0 accent-[#2d4fc4]" />
          </label>
          <p className="mt-3 text-sm text-ink-soft">Off by default. The studio becomes controller of team notes, and the data agreement is updated.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Pill>Owner: Maya Okafor</Pill>
            <Pill>3 of 3 seats used</Pill>
          </div>
        </Panel>
      </div>
    </>
  );
}
