"use client";

import type { ReactNode } from "react";
import { Check, Lock, Minus, Sparkles } from "lucide-react";
import { planNames, setDemoPlan, usePlan, type PlanFeature, type PlanSide } from "@/lib/plans";
import { ButtonLink, Panel, cx } from "./ui";

/** Small "Premium" tag next to paid features. */
export function PaidTag({ side, className }: { side: PlanSide; className?: string }) {
  return (
    <span className={cx("inline-flex shrink-0 items-center gap-1 rounded-full bg-tape px-2 py-0.5 text-[12px] font-semibold text-white", className)}>
      <Sparkles size={12} aria-hidden /> {planNames[side].paid}
    </span>
  );
}

/** Demo-only switch between the free and paid plan. */
export function DemoPlanSwitch({ side }: { side: PlanSide }) {
  const tier = usePlan(side);
  const names = planNames[side];
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-line px-3 py-2 text-sm text-ink-soft">
      <span>Demo: view as</span>
      <div className="inline-flex rounded-lg bg-mist p-0.5" role="radiogroup" aria-label="Demo plan">
        {(["free", "paid"] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={tier === t}
            onClick={() => setDemoPlan(side, t)}
            className={cx("min-h-9 rounded-md px-3 font-semibold", tier === t ? "bg-paper text-ink shadow-sm" : "text-ink-soft")}
          >
            {names[t]}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Shows `children` on the paid plan. On the free plan it shows `preview` (a blurred,
 * non-interactive teaser) under an upgrade card.
 */
export function PlanGate({
  side,
  title,
  benefits,
  preview,
  children,
}: {
  side: PlanSide;
  title: string;
  benefits: string[];
  preview?: ReactNode;
  children: ReactNode;
}) {
  const tier = usePlan(side);
  if (tier === "paid") return <>{children}</>;
  const names = planNames[side];
  const upgradeHref = side === "therapist" ? "/therapist/settings#plan" : "/client/plus";

  return (
    <div className="relative">
      {preview && (
        <div aria-hidden className="pointer-events-none select-none blur-[3px] opacity-60" inert>
          {preview}
        </div>
      )}
      <div className={cx(preview ? "absolute inset-x-0 top-6 flex justify-center px-2" : "")}>
        <Panel className="w-full max-w-lg border-tape shadow-[0_12px_40px_-16px_rgba(31,42,46,0.35)]">
          <p className="flex items-center gap-2 font-semibold text-tape-deep">
            <Lock size={18} aria-hidden /> Part of {names.paid}
          </p>
          <h2 className="mt-2 text-xl font-semibold">{title}</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-2 text-[15px]">
                <Check size={18} className="mt-0.5 shrink-0 text-tape" aria-hidden /> {b}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-soft">{names.price}. Everything on the free plan stays free.</p>
          <ButtonLink href={upgradeHref} className="mt-4 w-full">
            See {names.paid}
          </ButtonLink>
        </Panel>
      </div>
    </div>
  );
}

/** Free vs paid comparison table. */
export function PlanTable({ side, features }: { side: PlanSide; features: PlanFeature[] }) {
  const names = planNames[side];
  const cell = (v: boolean | string) =>
    v === true ? (
      <Check size={18} className="mx-auto text-good" aria-label="Included" />
    ) : v === false ? (
      <Minus size={18} className="mx-auto text-ink-soft/60" aria-label="Not included" />
    ) : (
      <span className="text-sm">{v}</span>
    );
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[340px] text-left text-[15px]">
        <thead className="text-sm text-ink-soft">
          <tr className="border-b border-line">
            <th className="py-2 pr-3 font-semibold">Feature</th>
            <th className="w-24 py-2 text-center font-semibold">{names.free}</th>
            <th className="w-24 py-2 text-center font-semibold text-tape-deep">{names.paid}</th>
          </tr>
        </thead>
        <tbody>
          {features.map((f) => (
            <tr key={f.name} className="border-b border-line last:border-0">
              <td className="py-2.5 pr-3">
                {f.href ? (
                  <a href={f.href} className="underline decoration-line underline-offset-2 hover:text-tape">
                    {f.name}
                  </a>
                ) : (
                  f.name
                )}
              </td>
              <td className="py-2.5 text-center">{cell(f.free)}</td>
              <td className="py-2.5 text-center">{cell(f.paid)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
