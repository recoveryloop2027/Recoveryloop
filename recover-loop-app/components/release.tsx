import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { releaseLabels, type Release } from "@/lib/features";
import { cx } from "./ui";

const tones: Record<Release, string> = {
  MVP: "bg-good-wash text-good",
  v1: "bg-tape-wash text-tape-deep",
  v2: "bg-warn-wash text-warn",
  Later: "bg-mist text-ink-soft",
};

/** Small tag saying which release a feature belongs to. */
export function ReleaseTag({ release, className }: { release: Release; className?: string }) {
  return (
    <span className={cx("inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[12px] font-semibold", tones[release], className)}>
      {releaseLabels[release].short}
    </span>
  );
}

/** Line under a page title: spec IDs and release, so visitors know this is planned, not live. */
export function SpecNote({ ids, release, children }: { ids: string; release: Release; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-line px-3 py-2 text-sm text-ink-soft">
      <ReleaseTag release={release} />
      <span>
        Spec {ids}. {children ?? (release === "MVP" ? "Part of the core release." : `Planned for the ${releaseLabels[release].long.toLowerCase()}. Shown here as a preview.`)}
      </span>
    </div>
  );
}

/** A tappable row that leads to another screen. */
export function LinkRow({ href, title, body, release, Icon }: { href: string; title: string; body: string; release?: Release; Icon?: typeof ChevronRight }) {
  return (
    <li>
      <Link href={href} className="flex items-center gap-4 px-4 py-3.5 hover:bg-tape-wash/50">
        {Icon && (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-tape-wash text-tape">
            <Icon size={19} aria-hidden />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2 font-semibold">
            {title} {release && <ReleaseTag release={release} />}
          </span>
          <span className="mt-0.5 block text-sm text-ink-soft">{body}</span>
        </span>
        <ChevronRight size={18} className="shrink-0 text-ink-soft" aria-hidden />
      </Link>
    </li>
  );
}

export function LinkList({ children }: { children: ReactNode }) {
  return <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">{children}</ul>;
}

/** Simple horizontal bar for group and report figures. */
export function Bar({ value, max = 100, tone = "tape" }: { value: number; max?: number; tone?: "tape" | "good" | "warn" }) {
  const color = { tape: "bg-tape", good: "bg-good", warn: "bg-warn" }[tone];
  return (
    <span className="block h-2 w-full overflow-hidden rounded-full bg-mist" aria-hidden>
      <span className={cx("block h-full rounded-full", color)} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
    </span>
  );
}
