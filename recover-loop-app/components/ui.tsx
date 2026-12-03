import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, CircleAlert, CircleCheck, Clock } from "lucide-react";
import type { ClientStatus, Trend } from "@/lib/mock-data";

function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}
export { cx };

type Variant = "primary" | "secondary" | "ghost" | "danger";
const variants: Record<Variant, string> = {
  primary: "bg-tape text-white hover:bg-tape-deep",
  secondary: "bg-paper text-ink border border-line hover:border-ink-soft",
  ghost: "text-tape hover:bg-tape-wash",
  danger: "bg-risk text-white hover:opacity-90",
};
const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 min-h-12 text-[15px] font-semibold transition-colors disabled:opacity-50";

export function Button({ variant = "primary", className, ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={cx(base, variants[variant], className)} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={cx(base, variants[variant], className)} {...props} />;
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cx("rounded-2xl bg-paper border border-line p-5", className)}>{children}</section>;
}

export function PageHeader({ title, intro, action }: { title: string; intro?: string; action?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h1 className="text-[28px] leading-tight font-semibold sm:text-[34px]">{title}</h1>
        {intro && <p className="mt-2 text-ink-soft">{intro}</p>}
      </div>
      {action}
    </header>
  );
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="text-lg font-semibold">{children}</h2>
      {action}
    </div>
  );
}

const statusStyles: Record<ClientStatus, { label: string; cls: string; Icon: typeof CircleCheck }> = {
  IMPROVING: { label: "Improving", cls: "bg-good-wash text-good", Icon: CircleCheck },
  FOLLOW_UP: { label: "Needs follow-up", cls: "bg-warn-wash text-warn", Icon: Clock },
  AT_RISK: { label: "At risk of not returning", cls: "bg-risk-wash text-risk", Icon: CircleAlert },
};

export function StatusChip({ status }: { status: ClientStatus }) {
  const s = statusStyles[status];
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold", s.cls)}>
      <s.Icon size={14} aria-hidden /> {s.label}
    </span>
  );
}

export function TrendMark({ trend }: { trend: Trend }) {
  const map = {
    up: { Icon: ArrowUpRight, label: "Comfort going up", cls: "text-good" },
    down: { Icon: ArrowDownRight, label: "Comfort going down", cls: "text-risk" },
    flat: { Icon: ArrowRight, label: "Comfort steady", cls: "text-ink-soft" },
  }[trend];
  return (
    <span className={cx("inline-flex items-center gap-1 text-sm font-medium", map.cls)}>
      <map.Icon size={16} aria-hidden />
      {map.label}
    </span>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center rounded-full bg-mist px-2.5 py-1 text-[13px] text-ink-soft", className)}>
      {children}
    </span>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[15px] font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-sm text-ink-soft">{hint}</span>}
    </label>
  );
}

export const inputCls =
  "w-full min-h-12 rounded-xl border border-line bg-white px-3.5 text-[16px] placeholder:text-ink-soft/70 focus:border-tape";

export function Notice({ tone = "info", children }: { tone?: "info" | "warn" | "risk" | "good"; children: ReactNode }) {
  const cls = {
    info: "bg-tape-wash text-tape-deep",
    warn: "bg-warn-wash text-warn",
    risk: "bg-risk-wash text-risk",
    good: "bg-good-wash text-good",
  }[tone];
  return <div className={cx("rounded-xl px-4 py-3 text-[15px]", cls)}>{children}</div>;
}

export function Stat({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div>
      <div className="font-display text-[32px] leading-none font-semibold">{value}</div>
      <div className="mt-1.5 text-sm text-ink-soft">{label}</div>
      {note && <div className="mt-1 text-sm font-medium text-good">{note}</div>}
    </div>
  );
}
