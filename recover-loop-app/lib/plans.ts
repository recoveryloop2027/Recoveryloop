"use client";

// Free and paid tiers for both sides of the product, and a demo switch so visitors
// can see each screen locked and unlocked. In production the plan comes from billing.
import { useSyncExternalStore } from "react";

export type PlanSide = "therapist" | "client";
export type PlanTier = "free" | "paid";

export const planNames: Record<PlanSide, { free: string; paid: string; price: string }> = {
  therapist: { free: "Free", paid: "Premium", price: "£24 a month" },
  client: { free: "Free", paid: "Premium", price: "£4.99 a month or £39.99 a year" },
};

/** One row of the free-vs-paid comparison. `free: false` means paid only. */
export type PlanFeature = { name: string; free: boolean | string; paid: boolean | string; href?: string };

export const therapistPlanFeatures: PlanFeature[] = [
  { name: "Clients", free: "Up to 15 active", paid: "Unlimited" },
  { name: "Voice notes and AI drafts", free: "10 a month", paid: "Unlimited" },
  { name: "Check-ins and rebooking messages", free: true, paid: true },
  { name: "Recovery Passports for your clients", free: true, paid: true },
  { name: "Retention dashboard", free: true, paid: true },
  { name: "Client behaviour report (check-ins, home care, care elsewhere)", free: false, paid: true, href: "/therapist/clients/c1/report" },
  { name: "Client feedback summary (strengths, what clients liked, what to improve)", free: false, paid: true, href: "/therapist/feedback" },
  { name: "Why clients stopped coming", free: false, paid: true, href: "/therapist/feedback#stopped" },
  { name: "Evidence report and export", free: false, paid: true, href: "/therapist/evidence" },
  { name: "Priority support", free: false, paid: true },
];

export const clientPlanFeatures: PlanFeature[] = [
  { name: "Your Recovery Passport and full history", free: true, paid: true },
  { name: "Check-ins from your therapist", free: true, paid: true },
  { name: "Sharing and the access log", free: true, paid: true },
  { name: "Download and delete", free: true, paid: true },
  { name: "My body report (patterns, left vs right, what helps you)", free: false, paid: true, href: "/client/report" },
  { name: "Stretches matched to your areas", free: false, paid: true, href: "/client/report#stretches" },
  { name: "Ask about my history (assistant that answers from your passport)", free: false, paid: true, href: "/client/ask" },
  { name: "Full video library", free: false, paid: true, href: "/client/learn" },
  { name: "Log how you feel any time, activity sync", free: false, paid: true, href: "/client/log" },
];

// ---- Demo plan switch (per browser, survives reloads, never required) ----

const key = (side: PlanSide) => `rl-demo-plan-${side}`;
const listeners = new Set<() => void>();

function read(side: PlanSide): PlanTier {
  try {
    const v = window.localStorage.getItem(key(side));
    if (v === "free" || v === "paid") return v;
  } catch {
    /* storage blocked: fall through to the default */
  }
  return "paid"; // The demo opens on the paid plan so every screen can be explored.
}

export function setDemoPlan(side: PlanSide, tier: PlanTier) {
  try {
    window.localStorage.setItem(key(side), tier);
  } catch {
    /* ignore: the switch still works for this page view */
  }
  memory[side] = tier;
  listeners.forEach((l) => l());
}

const memory: Partial<Record<PlanSide, PlanTier>> = {};

export function usePlan(side: PlanSide): PlanTier {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      const onStorage = () => cb();
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(cb);
        window.removeEventListener("storage", onStorage);
      };
    },
    () => memory[side] ?? read(side),
    () => "paid",
  );
}
