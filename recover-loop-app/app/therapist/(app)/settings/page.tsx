"use client";

import { useState } from "react";
import { BadgeCheck, CircleAlert } from "lucide-react";
import { Button, Field, Notice, PageHeader, Panel, Pill, SectionTitle, cx, inputCls } from "@/components/ui";
import { DemoPlanSwitch, PlanTable } from "@/components/plan-gate";
import { therapist } from "@/lib/mock-data";
import { therapistPlanFeatures } from "@/lib/plans";

const plans = [
  { id: "Free", price: "£0", per: "forever", note: "Up to 15 active clients and 10 AI drafts a month. Passports, check-ins and rebooking included." },
  { id: "Premium", price: "£24", per: "a month", note: "Unlimited clients and drafts, plus client behaviour and feedback reports." },
  { id: "Founding Member", price: "£180", per: "for 12 months", note: "Premium for the first 25 pilot therapists. One payment covers 12 months." },
];

export default function Settings() {
  const [lapsed, setLapsed] = useState(false);

  return (
    <>
      <PageHeader title="Settings" />

      {lapsed && (
        <div className="mb-6">
          <Notice tone="risk">
            <span className="flex items-start gap-2">
              <CircleAlert size={18} className="mt-0.5 shrink-0" aria-hidden />
              <span>
                Your subscription has ended. You can still see all your notes and clients, but you can&apos;t add sessions or send
                check-ins until you restart it. Your clients keep their passports.
              </span>
            </span>
          </Notice>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Panel>
          <SectionTitle>Your business</SectionTitle>
          <div className="flex flex-col gap-4">
            <Field label="Business name">
              <input className={inputCls} defaultValue={therapist.business} />
            </Field>
            <Field label="City">
              <input className={inputCls} defaultValue={therapist.city} />
            </Field>
            <Field label="Booking link" hint="Your Fresha, MassageHub or website booking page. Clients see this on every check-in.">
              <input className={inputCls} defaultValue={therapist.bookingUrl} />
            </Field>
            <div>
              <span className="mb-1.5 block text-[15px] font-semibold">Specialisms</span>
              <div className="flex flex-wrap gap-2">
                {therapist.specialisms.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </div>
            <Button className="self-start">Save changes</Button>
          </div>
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel>
            <SectionTitle>Verification</SectionTitle>
            <p className="flex items-center gap-2 font-semibold text-good">
              <BadgeCheck size={20} aria-hidden /> Verified on 3 Oct 2026
            </p>
            <p className="mt-2 text-sm text-ink-soft">Insurance expires 14 Mar 2027. We&apos;ll remind you a month before.</p>
            <Button variant="secondary" className="mt-4">
              Upload new insurance
            </Button>
          </Panel>

          <Panel>
            <span id="plan" className="block scroll-mt-24" />
            <SectionTitle>Plan and billing</SectionTitle>
            <DemoPlanSwitch side="therapist" />
            <div className="mb-4">
              <PlanTable side="therapist" features={therapistPlanFeatures} />
            </div>
            <div className="flex flex-col gap-3">
              {plans.map((p) => (
                <div
                  key={p.id}
                  className={cx("rounded-xl border p-4", p.id === therapist.plan ? "border-tape bg-tape-wash/50" : "border-line")}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-semibold">{p.id}</h3>
                    <span>
                      <span className="font-display text-2xl font-semibold">{p.price}</span>
                      <span className="text-sm text-ink-soft"> {p.per}</span>
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-soft">{p.note}</p>
                  {p.id === therapist.plan && <p className="mt-2 text-sm font-semibold text-tape-deep">Your plan. Free trial ends 3 Dec.</p>}
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-ink-soft">Prices are placeholders. 30-day free trial.</p>
            <Button variant="secondary" className="mt-4 w-full">
              Manage card and billing
            </Button>
          </Panel>

          <label className="flex items-center gap-3 rounded-xl border border-dashed border-line p-3 text-sm text-ink-soft">
            <input type="checkbox" className="h-5 w-5 accent-[#2d4fc4]" checked={lapsed} onChange={(e) => setLapsed(e.target.checked)} />
            Demo: show what a lapsed subscription looks like
          </label>
        </div>
      </div>
    </>
  );
}
