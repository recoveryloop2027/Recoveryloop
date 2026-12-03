"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import {
  BarChart3,
  BadgeCheck,
  BookUser,
  Bot,
  Braces,
  CalendarDays,
  Ellipsis,
  FileLock2,
  FileText,
  GraduationCap,
  HeartPulse,
  Home,
  LayoutGrid,
  Lightbulb,
  LockKeyhole,
  LogOut,
  Mic,
  QrCode,
  Settings,
  Share2,
  ShieldCheck,
  TrendingUp,
  UserRound,
  Users,
} from "lucide-react";
import { brand } from "@/config/brand";
import { cx } from "./ui";

type Role = "therapist" | "client" | "admin" | "employer";

type NavItem = {
  href: string;
  label: string;
  Icon: typeof Home;
  primary?: boolean;
  /** Other screens that belong under the same tab, so the tab stays highlighted on them. */
  also?: string[];
  /** false = side rail only; kept off the phone tab bar so it stays readable. */
  tab?: boolean;
};

const therapistMore = ["/therapist/feedback", "/therapist/pre-session", "/therapist/check-ins", "/therapist/templates", "/therapist/modules", "/therapist/evidence", "/therapist/co-care", "/therapist/referrals", "/therapist/clients/import-notes", "/therapist/team"];
const clientMore = ["/client/report", "/client/ask", "/client/notifications", "/client/care-team", "/client/terms", "/client/learn", "/client/plus", "/client/log", "/client/find"];

const nav: Record<Role, NavItem[]> = {
  therapist: [
    { href: "/therapist", label: "Clients", Icon: Users },
    { href: "/therapist/sessions/new", label: "New session", Icon: Mic, primary: true },
    { href: "/therapist/clients/new", label: "Add clients", Icon: BookUser },
    { href: "/therapist/settings", label: "Settings", Icon: Settings },
    { href: "/therapist/more", label: "More", Icon: Ellipsis, also: therapistMore },
  ],
  client: [
    { href: "/client", label: "Passport", Icon: Home, also: ["/client/assessment", "/client/profile"] },
    { href: "/client/history", label: "History", Icon: HeartPulse, also: ["/client/body", "/client/before", "/client/after"] },
    { href: "/client/progress", label: "Progress", Icon: BarChart3 },
    { href: "/client/sharing", label: "Sharing", Icon: Share2 },
    { href: "/client/privacy", label: "Privacy", Icon: FileLock2, tab: false },
    { href: "/client/more", label: "More", Icon: Ellipsis, also: clientMore },
  ],
  admin: [
    { href: "/admin", label: "Overview", Icon: LayoutGrid },
    { href: "/admin/verification", label: "Verification", Icon: BadgeCheck },
    { href: "/admin/data-requests", label: "Data requests", Icon: ShieldCheck },
    { href: "/admin/metrics", label: "Key metrics", Icon: BarChart3 },
    { href: "/admin/growth", label: "Revenue and funnel", Icon: TrendingUp, tab: false },
    { href: "/admin/ai", label: "AI safety", Icon: Bot, tab: false },
    { href: "/admin/schema", label: "Data schema", Icon: Braces, tab: false },
    { href: "/admin/security", label: "Security", Icon: LockKeyhole, tab: false },
    { href: "/admin/insights", label: "Outcome insights", Icon: Lightbulb, tab: false },
  ],
  employer: [
    { href: "/employer", label: "Dashboard", Icon: LayoutGrid },
    { href: "/employer/report", label: "Report", Icon: FileText },
    { href: "/employer/roster", label: "On-site days", Icon: CalendarDays },
    { href: "/employer/enrol", label: "Invite", Icon: QrCode },
    { href: "/employer/series", label: "Videos", Icon: GraduationCap },
  ],
};

const who: Record<Role, { name: string; detail: string }> = {
  therapist: { name: "Maya Okafor", detail: "Edgbaston Sports Massage" },
  client: { name: "Sam Patel", detail: "Recovery Passport" },
  admin: { name: "Founder", detail: "Admin" },
  employer: { name: "Midlands Build Ltd", detail: "Employer" },
};

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cx("flex min-h-11 shrink-0 items-center gap-2 font-display text-[19px] font-semibold whitespace-nowrap", className)}>
      <svg viewBox="0 0 64 64" className="h-7 w-7 shrink-0" aria-hidden>
        <rect width="64" height="64" rx="14" fill="var(--color-tape)" />
        <path d="M32 14a18 18 0 1 1-17.2 12.7" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <path d="M10 22l5 5 6-4" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {brand.name}
    </Link>
  );
}

/** Shown on every demo screen so visitors know the people and numbers are examples. */
export function DemoBar() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-3 bg-ink px-4 py-1 text-center text-[13px] text-white/85">
      <span>
        <span className="mr-2 rounded bg-white/15 px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase">Demo</span>
        Sample data<span className="hidden sm:inline">. Nothing you enter is saved</span>.
      </span>
      <Link href="/join" className="inline-flex min-h-10 items-center font-semibold text-white underline underline-offset-2">
        Register interest
      </Link>
    </div>
  );
}

function RailLinks({ role, path }: { role: Role; path: string }) {
  return (
    <>
      {nav[role].map(({ href, label, Icon, also }) => (
        <Link
          key={href}
          href={href}
          className={cx(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium",
            isActive(role, path, href, also) ? "bg-tape-wash text-tape-deep" : "text-ink-soft hover:bg-mist hover:text-ink",
          )}
        >
          <Icon size={19} aria-hidden /> {label}
        </Link>
      ))}
    </>
  );
}

function TabLinks({ role, path }: { role: Role; path: string }) {
  return (
    <>
      {tabItems(role).map(({ href, label, Icon, primary, also }) => (
        <Link
          key={href}
          href={href}
          className={cx(
            "flex flex-col items-center gap-1 py-2.5 text-[12px] font-medium",
            isActive(role, path, href, also) ? "text-tape" : "text-ink-soft",
          )}
        >
          {primary ? (
            <span className="-mt-6 grid h-13 w-13 place-items-center rounded-full bg-tape text-white shadow-[0_6px_16px_-6px_rgba(45,79,196,0.6)]">
              <Icon size={22} aria-hidden />
            </span>
          ) : (
            <Icon size={21} aria-hidden />
          )}
          {label}
        </Link>
      ))}
    </>
  );
}

const tabItems = (role: Role) => nav[role].filter((i) => i.tab !== false);

function isActive(role: Role, path: string, href: string, also?: string[]) {
  if (also?.some((a) => path === a || path.startsWith(a + "/"))) return true;
  return href === `/${role}` ? path === href : path === href || path.startsWith(href + "/");
}

// usePathname must sit inside <Suspense> in this Next.js version.
function WithPath({ render }: { render: (path: string) => ReactNode }) {
  return <>{render(usePathname())}</>;
}
function Active({ render }: { render: (path: string) => ReactNode }) {
  return (
    <Suspense fallback={render("")}>
      <WithPath render={render} />
    </Suspense>
  );
}

export function AppShell({ role, children }: { role: Role; children: ReactNode }) {
  const items = tabItems(role);

  return (
    <div className="flex min-h-screen flex-col">
      <DemoBar />
      <div className="flex flex-1">
        {/* Desktop side rail */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-line bg-paper px-4 py-6 lg:flex">
          <Logo className="px-2" />
          <nav className="mt-8 flex flex-col gap-1" aria-label="Main">
            <Active render={(p) => <RailLinks role={role} path={p} />} />
          </nav>
          <div className="mt-auto">
            <div className="flex items-center gap-3 rounded-xl px-3 py-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-mist">
                <UserRound size={18} aria-hidden />
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-semibold">{who[role].name}</span>
                <span className="text-ink-soft">{who[role].detail}</span>
              </span>
            </div>
            <Link
              href="/"
              className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-ink-soft hover:bg-mist hover:text-ink"
            >
              <LogOut size={19} aria-hidden /> Leave demo
            </Link>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile top bar */}
          <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-1.5 backdrop-blur lg:hidden">
            <Logo />
            <span className="flex min-w-0 items-center gap-1">
              <span className="truncate text-sm text-ink-soft">{who[role].name}</span>
              <Link href="/" aria-label="Leave demo" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-mist">
                <LogOut size={19} aria-hidden />
              </Link>
            </span>
          </header>
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-28 sm:px-6 lg:px-10 lg:pt-10 lg:pb-12">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-20 grid border-t border-line bg-paper/95 backdrop-blur lg:hidden"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`, paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <Active render={(p) => <TabLinks role={role} path={p} />} />
      </nav>
    </div>
  );
}
