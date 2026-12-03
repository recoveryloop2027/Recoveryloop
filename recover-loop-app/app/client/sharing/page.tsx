"use client";

import { useState } from "react";
import { Eye, Link2Off } from "lucide-react";
import { Button, ButtonLink, PageHeader, Panel, SectionTitle, cx } from "@/components/ui";
import { accessLog, shares as initialShares } from "@/lib/mock-data";

export default function Sharing() {
  const [shares, setShares] = useState(initialShares);
  const [confirm, setConfirm] = useState<string | null>(null);

  return (
    <>
      <PageHeader
        title="Sharing"
        intro="You decide who sees your passport and for how long. Switch anyone off at any time."
        action={<ButtonLink href="/client/sharing/new">Share my passport</ButtonLink>}
      />

      <SectionTitle>Who can see your passport</SectionTitle>
      <ul className="mb-8 flex flex-col gap-3">
        {shares.map((s) => {
          const active = s.status === "active";
          return (
            <li key={s.id}>
              <Panel className={cx(!active && "bg-mist/60")}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold">{s.name}</p>
                    <p className="text-sm text-ink-soft">
                      {s.role}, {s.email}
                    </p>
                    <p className="mt-2 text-[15px]">
                      {s.scope}.{" "}
                      {active ? <>Access until {s.expires}.</> : <span className="font-semibold">Access ended {s.expires}.</span>}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
                      <Eye size={15} aria-hidden /> Viewed {s.views} {s.views === 1 ? "time" : "times"}
                    </p>
                  </div>
                  {active &&
                    (confirm === s.id ? (
                      <div className="flex gap-2">
                        <Button variant="secondary" className="min-h-10" onClick={() => setConfirm(null)}>
                          Keep
                        </Button>
                        <Button
                          variant="danger"
                          className="min-h-10"
                          onClick={() => {
                            setShares(shares.map((x) => (x.id === s.id ? { ...x, status: "expired" as const, expires: "today" } : x)));
                            setConfirm(null);
                          }}
                        >
                          Stop sharing now
                        </Button>
                      </div>
                    ) : (
                      <Button variant="secondary" className="min-h-10" onClick={() => setConfirm(s.id)}>
                        <Link2Off size={17} aria-hidden /> Stop sharing
                      </Button>
                    ))}
                </div>
              </Panel>
            </li>
          );
        })}
      </ul>

      <SectionTitle>Who has looked at your passport</SectionTitle>
      <Panel>
        <ol className="divide-y divide-line">
          {accessLog.map((a) => (
            <li key={a.when} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:gap-4">
              <span className="w-36 shrink-0 text-sm text-ink-soft">{a.when}</span>
              <span>
                <span className="font-semibold">{a.who}</span> <span className="text-ink-soft">{a.what.charAt(0).toLowerCase() + a.what.slice(1)}</span>
              </span>
            </li>
          ))}
        </ol>
      </Panel>
    </>
  );
}
