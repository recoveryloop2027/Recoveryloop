"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PublicFrame } from "@/components/public-frame";
import { ReleaseTag } from "@/components/release";
import { cx } from "@/components/ui";
import { allFeatures, featureGroups, releaseLabels, type Release } from "@/lib/features";

const releases: Release[] = ["MVP", "v1", "v2", "Later"];

export function FeatureMap() {
  const [only, setOnly] = useState<Release | "ALL">("ALL");
  const count = (r: Release) => allFeatures.filter((f) => f.release === r).length;

  return (
    <PublicFrame width="max-w-4xl">
      <h1 className="mt-2 text-[30px] leading-tight font-semibold sm:text-[34px]">Feature map</h1>
      <p className="mt-2 max-w-2xl text-ink-soft">
        All {allFeatures.length} features in the Product Feature Specification (17 November 2026), each linked to its demo screen.
        Features after the pilot are previews with sample data.
      </p>

      <div className="mt-6 mb-8 -mx-5 flex gap-2 no-scrollbar overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter by release">
        {(["ALL", ...releases] as const).map((r) => (
          <button
            key={r}
            role="tab"
            aria-selected={only === r}
            onClick={() => setOnly(r)}
            className={cx(
              "min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold",
              only === r ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink-soft",
            )}
          >
            {r === "ALL" ? `All ${allFeatures.length}` : `${releaseLabels[r].short} ${count(r)}`}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-10">
        {featureGroups.map((g) => {
          const list = g.features.filter((f) => only === "ALL" || f.release === only);
          if (list.length === 0) return null;
          return (
            <section key={g.id} aria-labelledby={`g-${g.id}`}>
              <h2 id={`g-${g.id}`} className="text-xl font-semibold">
                {g.title}
              </h2>
              <p className="mt-1 mb-3 text-sm text-ink-soft">{g.intro}</p>
              <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
                {list.map((f) => (
                  <li key={f.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:gap-5">
                    <span className="w-12 shrink-0 font-display text-[15px] font-semibold text-tape tabular-nums">{f.id}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold">{f.name}</span>
                        <ReleaseTag release={f.release} />
                        <span className="text-[12px] font-semibold text-ink-soft">{f.priority}</span>
                      </div>
                      {f.note && <p className="mt-1 text-sm text-ink-soft">{f.note}</p>}
                      <div className="mt-2 flex flex-wrap gap-2">
                        {f.views.map(([label, href]) => (
                          <Link
                            key={href + label}
                            href={href}
                            className="inline-flex min-h-9 items-center gap-1 rounded-full border border-line px-3 text-sm font-semibold text-tape hover:border-tape"
                          >
                            {label} <ArrowUpRight size={14} aria-hidden />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </PublicFrame>
  );
}
