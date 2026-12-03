"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { DemoPlanSwitch, PlanTable } from "@/components/plan-gate";
import { SpecNote } from "@/components/release";
import { Button, Notice, PageHeader, Panel, Pill, SectionTitle, cx } from "@/components/ui";
import { modules } from "@/lib/mock-extra";
import { clientPlanFeatures, usePlan } from "@/lib/plans";

export default function PassportPremium() {
  const [period, setPeriod] = useState<"month" | "year">("year");
  const tier = usePlan("client");

  return (
    <>
      <PageHeader title="Free and Premium" intro="Your passport stays free, always. Premium adds reports and help built from your own history." />
      <SpecNote ids="LE5, TK5, TK6, LE6, LE7" release="Later">Optional from January 2029. Free features never move behind the paywall.</SpecNote>
      <DemoPlanSwitch side="client" />

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Panel>
          <SectionTitle>What each plan includes</SectionTitle>
          <PlanTable side="client" features={clientPlanFeatures} />
        </Panel>

        <Panel className="border-tape">
          <SectionTitle>Premium</SectionTitle>
          {tier === "paid" ? (
            <Notice tone="good">You&apos;re on Premium (demo). Renews 25 Nov 2027.</Notice>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Billing period">
                {(["month", "year"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    role="radio"
                    aria-checked={period === p}
                    onClick={() => setPeriod(p)}
                    className={cx("min-h-14 rounded-xl border px-3 text-left", period === p ? "border-tape bg-tape-wash/60" : "border-line bg-white")}
                  >
                    <span className="block font-display text-xl font-semibold">{p === "month" ? "£4.99" : "£39.99"}</span>
                    <span className="text-sm text-ink-soft">{p === "month" ? "a month" : "a year (save 33%)"}</span>
                  </button>
                ))}
              </div>

              {/* DMCC Act: key information before purchase */}
              <div className="mt-4 rounded-xl bg-mist p-3 text-sm text-ink-soft">
                <p className="font-semibold text-ink">Before you buy</p>
                <ul className="mt-1 list-disc pl-5">
                  <li>Renews every {period} at {period === "month" ? "£4.99" : "£39.99"} until you cancel.</li>
                  <li>We remind you before each yearly renewal.</li>
                  <li>Cancel online in two taps. 14 days to change your mind for a full refund.</li>
                </ul>
              </div>
              <Button className="mt-4 w-full" disabled>
                Coming in 2029
              </Button>
            </>
          )}
        </Panel>
      </div>

      <div className="mt-8">
        <SectionTitle>In the Premium library</SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <li key={m.id} className="rounded-xl border border-line bg-paper p-3">
              <p className="flex items-start justify-between gap-2 font-semibold">
                {m.title} {tier === "free" && <Lock size={16} className="mt-1 shrink-0 text-ink-soft" aria-label="Premium" />}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Pill>{m.mins} min</Pill>
                <Pill>{m.activity}</Pill>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6">
        <Notice>Prices are from the business plan and may change before launch.</Notice>
      </div>
    </>
  );
}
