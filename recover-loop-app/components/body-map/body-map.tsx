"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { Rotate3d } from "lucide-react";
import { tensionLabels, type Figure } from "@/copy/wording";
import { frequencyColors, tensionColors } from "@/lib/body-colors";
import { useDemoProfile } from "@/lib/demo-profile";
import type { SpotKey } from "@/lib/regions";
import { cx } from "../ui";
import type { BodyView } from "./body-model";

const BodyModel = dynamic(() => import("./body-model"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center text-sm text-ink-soft">Loading body map…</div>
  ),
});


const views: { id: BodyView; label: string }[] = [
  { id: "front", label: "Front" },
  { id: "back", label: "Back" },
  { id: "left", label: "Left side" },
  { id: "right", label: "Right side" },
];

export function BodyMap({
  fills,
  selected,
  onSelect,
  autoRotate,
  initialView = "front",
  className,
  hint = true,
  figure,
}: {
  fills?: Partial<Record<SpotKey, string>>;
  selected?: SpotKey | null;
  onSelect?: (spot: SpotKey) => void;
  autoRotate?: boolean;
  initialView?: BodyView;
  className?: string;
  hint?: boolean;
  /** Body proportions. Defaults to the demo client's choice in their profile. */
  figure?: Figure;
}) {
  const profile = useDemoProfile();
  const [view, setView] = useState<BodyView>(initialView);
  const [nonce, setNonce] = useState(0);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  return (
    <div className={cx("relative overflow-hidden rounded-2xl border border-line bg-[radial-gradient(ellipse_at_50%_40%,#ffffff_0%,#dfe5f6_100%)]", className)}>
      <div className="absolute inset-0">
        <BodyModel
          view={view}
          viewNonce={nonce}
          fills={fills}
          selected={selected}
          onSelect={onSelect}
          autoRotate={autoRotate}
          onHover={setHoverLabel}
          figure={figure ?? profile.figure}
        />
      </div>

      {hint && (
        <div className="pointer-events-none absolute top-3 left-3 flex max-w-[calc(100%-7.5rem)] items-center gap-1.5 rounded-2xl bg-paper/90 px-3 py-1.5 text-[13px] leading-tight text-ink-soft">
          <Rotate3d size={15} aria-hidden />
          {hoverLabel ?? (onSelect ? "Swipe sideways to turn, tap an area" : "Swipe sideways to turn")}
        </div>
      )}

      <Link
        href="/credits"
        className="absolute top-2 right-3 inline-flex min-h-9 items-center text-[11px] text-ink-soft/80 underline-offset-2 hover:underline"
      >
        3D model credits
      </Link>

      <div
        role="group"
        aria-label="Choose view"
        className="absolute inset-x-3 bottom-3 grid grid-cols-4 gap-1 rounded-xl bg-paper/90 p-1 backdrop-blur"
      >
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => {
              setView(v.id);
              setNonce((n) => n + 1);
            }}
            aria-pressed={view === v.id}
            className={cx(
              "min-h-10 rounded-lg text-[13px] font-semibold",
              view === v.id ? "bg-ink text-white" : "text-ink-soft hover:bg-mist",
            )}
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TensionLegend() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink-soft" aria-label="Tension colours">
      {tensionLabels.map((l, i) => (
        <li key={l} className="flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-full border border-black/10" style={{ background: tensionColors[i] }} />
          {i}: {l}
        </li>
      ))}
    </ul>
  );
}

export function FrequencyLegend() {
  return (
    <div className="flex items-center gap-2 text-sm text-ink-soft">
      <span>Less often</span>
      <span className="flex">
        {frequencyColors.map((c) => (
          <span key={c} className="h-3.5 w-6 first:rounded-l-full last:rounded-r-full" style={{ background: c }} />
        ))}
      </span>
      <span>More often</span>
    </div>
  );
}
