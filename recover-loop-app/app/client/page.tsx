import Link from "next/link";
import { ArrowRight, ClipboardCheck, MessageCircle, PenLine } from "lucide-react";
import { BodyMap } from "@/components/body-map/body-map";
import { JourneyCard, StorySummary } from "@/components/history";
import { tensionFills } from "@/lib/body-colors";
import { LoopStrip } from "@/components/loop-strip";
import { TherapistCard } from "@/components/passport";
import { ButtonLink, Panel, Pill, SectionTitle } from "@/components/ui";
import { wellnessDisclaimer } from "@/copy/wording";
import { nextCheckIn, passportOwner, sessions } from "@/lib/mock-data";

const linkCls = "inline-flex min-h-11 items-center text-sm font-semibold text-tape";

const todo = [
  { href: "/checkin/demo", Icon: MessageCircle, title: `${nextCheckIn.label} is due`, body: `Under a minute. Due ${nextCheckIn.date}.`, tone: "due" },
  { href: "/client/before", Icon: PenLine, title: "Before your next session", body: "Tell Maya how things feel, in your own words.", tone: "plain" },
  { href: "/client/assessment", Icon: ClipboardCheck, title: "Your assessment", body: "About 3 minutes, mostly taps. Update it any time.", tone: "plain" },
] as const;

export default function Passport() {
  const latest = sessions[0];
  return (
    <>
      <header className="mb-6">
        <p className="text-ink-soft">Recovery Passport</p>
        <h1 className="text-[32px] leading-tight font-semibold">Hi {passportOwner.firstName}</h1>
      </header>

      <div className="mb-6">
        <TherapistCard />
      </div>

      <ul className="mb-6 grid gap-3 md:grid-cols-3">
        {todo.map(({ href, Icon, title, body, tone }) => (
          <li key={href}>
            <Link
              href={href}
              className={`group flex h-full items-start gap-3 rounded-2xl border p-4 transition-colors hover:border-tape ${
                tone === "due" ? "border-warn/40 bg-warn-wash" : "border-line bg-paper"
              }`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/70 text-tape-deep">
                <Icon size={20} aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{title}</span>
                <span className="mt-0.5 block text-sm text-ink-soft">{body}</span>
              </span>
              <ArrowRight size={18} aria-hidden className="mt-1 shrink-0 text-ink-soft transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>

      <Panel className="mb-6">
        <SectionTitle>Since your last session</SectionTitle>
        <p className="mb-5 text-sm text-ink-soft">
          Session on {latest.date}. Your next follow-up is on {nextCheckIn.date}.
        </p>
        <LoopStrip current={1} compact />
      </Panel>

      <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Panel>
          <SectionTitle action={<Link href="/client/body" className={linkCls}>By body area</Link>}>Latest session</SectionTitle>
          <BodyMap fills={tensionFills(latest.spots)} initialView="back" className="h-[360px]" />
        </Panel>
        <Panel>
          <SectionTitle action={<Link href="/client/profile" className={linkCls}>Edit</Link>}>About me</SectionTitle>
          <dl className="flex flex-col gap-4 text-[15px]">
            <div>
              <dt className="text-sm text-ink-soft">Activities</dt>
              <dd className="mt-1 flex flex-wrap gap-2">
                {passportOwner.activities.map((a) => (
                  <Pill key={a}>{a}</Pill>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">My goal</dt>
              <dd className="mt-1">{passportOwner.goals}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">How active I am</dt>
              <dd className="mt-1">{passportOwner.weeklyActivity}</dd>
            </div>
          </dl>
          <ButtonLink href="/client/sharing/new" variant="secondary" className="mt-6 w-full">
            Share my passport
          </ButtonLink>
        </Panel>
      </div>

      <div className="mb-6">
        <StorySummary />
      </div>
      <SectionTitle action={<Link href="/client/history" className={linkCls}>Full history</Link>}>Latest session, start to finish</SectionTitle>
      <JourneyCard session={latest} defaultOpen />
      <ButtonLink href="/client/history" variant="secondary" className="mt-4 w-full sm:w-auto">
        See all {sessions.length} sessions
      </ButtonLink>
      <p className="mt-8 text-sm text-ink-soft">{wellnessDisclaimer}</p>
    </>
  );
}
