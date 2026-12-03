"use client";

import { useState } from "react";

type Series = { key: string; label: string; color: string };

/** Line chart, 0-10 scale. Crosshair + tooltip on hover/tap, legend + end labels. */
export function ScoreChart({
  data,
  series,
  max = 10,
  height = 220,
}: {
  data: ({ date: string } & Record<string, number | string>)[];
  series: Series[];
  max?: number;
  height?: number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = height;
  const pad = { l: 28, r: 74, t: 14, b: 28 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const x = (i: number) => pad.l + (data.length === 1 ? iw / 2 : (i / (data.length - 1)) * iw);
  const y = (v: number) => pad.t + ih - (v / max) * ih;
  const ticks = [0, max / 2, max];

  return (
    <figure>
      {series.length > 1 && (
        <figcaption className="mb-2 flex flex-wrap gap-4 text-sm text-ink-soft">
          {series.map((s) => (
            <span key={s.key} className="flex items-center gap-1.5">
              <span className="h-[3px] w-4 rounded-full" style={{ background: s.color }} />
              {s.label}
            </span>
          ))}
        </figcaption>
      )}
      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full touch-none"
          role="img"
          aria-label={`${series.map((s) => s.label).join(" and ")} over time, from ${data[0]?.date} to ${data[data.length - 1]?.date}`}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const px = ((e.clientX - r.left) / r.width) * W;
            const i = Math.round(((px - pad.l) / iw) * (data.length - 1));
            setHover(Math.max(0, Math.min(data.length - 1, i)));
          }}
          onPointerLeave={() => setHover(null)}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#e3e7e5" strokeWidth={1} />
              <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize={12} fill="#4f5b60">
                {t}
              </text>
            </g>
          ))}
          {data.map((d, i) =>
            i === 0 || i === data.length - 1 || data.length <= 6 ? (
              <text key={d.date} x={x(i)} y={H - 6} textAnchor="middle" fontSize={12} fill="#4f5b60">
                {d.date}
              </text>
            ) : null,
          )}
          {hover !== null && (
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + ih} stroke="#4f5b60" strokeWidth={1} strokeDasharray="3 3" />
          )}
          {series.map((s) => {
            const pts = data.map((d, i) => `${x(i)},${y(Number(d[s.key]))}`).join(" ");
            const last = data[data.length - 1];
            return (
              <g key={s.key}>
                <polyline points={pts} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
                {data.map((d, i) => (
                  <circle
                    key={i}
                    cx={x(i)}
                    cy={y(Number(d[s.key]))}
                    r={hover === i ? 5.5 : 4}
                    fill={s.color}
                    stroke="#fcfcfb"
                    strokeWidth={2}
                  />
                ))}
                <text x={x(data.length - 1) + 10} y={y(Number(last[s.key])) + 4} fontSize={12} fill="#1f2a2e" fontWeight={600}>
                  {s.label.split(" ")[0]} {String(last[s.key])}
                </text>
              </g>
            );
          })}
        </svg>
        {hover !== null && (
          <div
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-lg border border-line bg-paper px-3 py-2 text-sm shadow-sm"
            style={{ left: `${(x(hover) / W) * 100}%` }}
          >
            <div className="font-semibold">{data[hover].date}</div>
            {series.map((s) => (
              <div key={s.key} className="flex items-center gap-1.5 text-ink-soft">
                <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                {s.label}: <span className="font-semibold text-ink">{String(data[hover][s.key])}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </figure>
  );
}

/** Weekly bars (percent) with a dashed target line. Single series, no legend needed. */
export function TargetBars({
  data,
  target,
  label,
  suffix = "%",
}: {
  data: { week: string; value: number }[];
  target?: number;
  label: string;
  suffix?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 320;
  const H = 170;
  const pad = { l: 8, r: 8, t: 34, b: 24 };
  const max = Math.max(100, ...data.map((d) => d.value));
  const bw = (W - pad.l - pad.r) / data.length;
  const ih = H - pad.t - pad.b;
  const y = (v: number) => pad.t + ih - (v / max) * ih;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${label} by week`}>
        <line x1={pad.l} x2={W - pad.r} y1={y(0)} y2={y(0)} stroke="#c9d0cd" />
        {data.map((d, i) => {
          const bx = pad.l + i * bw + bw * 0.22;
          const w = bw * 0.56;
          const top = y(d.value);
          const isLast = i === data.length - 1;
          return (
            <g key={d.week} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
              <rect x={pad.l + i * bw} y={pad.t} width={bw} height={ih} fill="transparent" />
              <path
                d={`M${bx},${y(0)} V${top + 4} Q${bx},${top} ${bx + 4},${top} H${bx + w - 4} Q${bx + w},${top} ${bx + w},${top + 4} V${y(0)} Z`}
                fill={hover === i || isLast ? "#2d4fc4" : "#9fb1ea"}
              />
              {(isLast || hover === i) && (
                <text x={bx + w / 2} y={top - 6} textAnchor="middle" fontSize={12} fontWeight={600} fill="#1f2a2e">
                  {d.value}
                  {suffix}
                </text>
              )}
              <text x={bx + w / 2} y={H - 6} textAnchor="middle" fontSize={11} fill="#4f5b60">
                {d.week}
              </text>
            </g>
          );
        })}
        {target !== undefined && (
          <g>
            <line x1={pad.l} x2={W - pad.r} y1={y(target)} y2={y(target)} stroke="#1f2a2e" strokeDasharray="4 4" strokeWidth={1.25} />
            <text x={pad.l} y={pad.t - 8} textAnchor="start" fontSize={11} fill="#1f2a2e">
              Dashed line: target {target}
              {suffix}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
