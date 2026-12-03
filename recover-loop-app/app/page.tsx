"use client";

import Link from "next/link";
import { ArrowRight, ClipboardList, HeartPulse } from "lucide-react";
import { BodyMap } from "@/components/body-map/body-map";
import { tensionFills } from "@/lib/body-colors";
import { Logo } from "@/components/app-shell";
import { LoopStrip } from "@/components/loop-strip";
import { SiteFooter } from "@/components/public-frame";
import { ButtonLink } from "@/components/ui";
import { mailto } from "@/config/brand";
import { wellnessDisclaimer } from "@/copy/wording";

const heroFills = tensionFills({ "CALF.LEFT": 3, "HAMSTRING.LEFT": 2, "CALF.RIGHT": 1, "OUTER_HIP.LEFT": 1 });

const stages = [
  { name: "Assess", body: "Your activity, work, goals and where you feel tight are captured once and reused." },
  { name: "Personalise", body: "Follow-ups and advice are shaped around you and what your therapist found." },
  { name: "Treat", body: "Each session is recorded as a clear note that your therapist checks and approves." },
  { name: "Learn", body: "You get your therapist's own home-care advice, in plain English." },
  { name: "Track", body: "Short follow-ups between sessions record how it feels." },
  { name: "Improve", body: "Your answers go back to your therapist, who adjusts and invites you back when it helps." },
];

const demos = [
  {
    href: "/therapist",
    Icon: ClipboardList,
    title: "Therapist dashboard",
    body: "See your clients, who is improving and who needs a nudge, and how a voice note becomes a session record.",
    cta: "Open the therapist demo",
  },
  {
    href: "/client",
    Icon: HeartPulse,
    title: "Recovery Passport",
    body: "What a client sees: their body map, session history in plain English, progress and sharing controls.",
    cta: "Open the client demo",
  },
];

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-5">
        <Logo />
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Site">
          <Link
            href="/sign-in"
            className="hidden min-h-11 items-center rounded-xl px-2.5 text-[15px] font-semibold whitespace-nowrap text-ink-soft hover:text-ink min-[400px]:inline-flex sm:px-3"
          >
            Sign in
          </Link>
          <ButtonLink href="/join" className="min-h-11 px-3.5 text-sm whitespace-nowrap">
            Register interest
          </ButtonLink>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pt-4 pb-14 sm:px-5 lg:grid-cols-[1fr_1.05fr] lg:pt-10 lg:pb-16">
          <div className="max-w-xl">
            <p className="mb-4 inline-flex items-center rounded-full bg-tape-wash px-3 py-1 text-sm font-semibold text-tape-deep">
              Opening soon in Birmingham
            </p>
            <h1 className="text-[36px] leading-[1.05] font-semibold sm:text-[56px]">
              Recovery doesn&apos;t stop when the session ends.
            </h1>
            <p className="mt-5 text-[17px] text-ink-soft sm:text-lg">
              For sports and massage therapists: turn a 30-second voice note into a clear session record, check in
              with clients on day 3 and day 10, and bring them back when they need you.
            </p>
            <p className="mt-3 text-[17px] text-ink-soft sm:text-lg">
              For clients: a Recovery Passport you own and can share with your physio, coach or trainer.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/join">Register your interest</ButtonLink>
              <ButtonLink href="#demo" variant="secondary">
                Try the demo
              </ButtonLink>
            </div>
          </div>
          <BodyMap fills={heroFills} autoRotate className="h-[420px] sm:h-[560px]" hint={false} figure="neutral" />
        </section>

        <section className="border-y border-line bg-paper">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-14">
            <h2 className="max-w-xl text-[26px] leading-tight font-semibold sm:text-[28px]">The loop between sessions</h2>
            <p className="mt-2 max-w-xl text-ink-soft">
              Every session starts a short loop that keeps your client on track and keeps you in mind.
            </p>
            <div className="mt-10">
              <LoopStrip />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-5 sm:pt-16">
          <h2 className="max-w-xl text-[26px] leading-tight font-semibold sm:text-[28px]">Six stages, one loop</h2>
          <p className="mt-2 max-w-xl text-ink-soft">
            The method behind every Recovery Passport. Each stage feeds the next, so nobody starts from scratch.
          </p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {stages.map((s, i) => (
              <li key={s.name} className="rounded-2xl border border-line bg-paper p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-tape text-[14px] font-bold text-white">{i + 1}</span>
                  <h3 className="text-lg font-semibold">{s.name}</h3>
                </div>
                <p className="mt-2.5 text-[15px] text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-5 sm:py-16 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">For therapists</h2>
            <ul className="mt-4 space-y-3 text-[16px] text-ink-soft">
              <li>Speak your notes after a session. AI drafts them, you check and approve.</li>
              <li>See who&apos;s improving, who needs a nudge, and who might not come back.</li>
              <li>Keep using Fresha or MassageHub for bookings. We just link to them.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">For clients</h2>
            <ul className="mt-4 space-y-3 text-[16px] text-ink-soft">
              <li>One place for your recovery history, written in plain English.</li>
              <li>Share it with anyone in your care team by secure link, and switch it off any time.</li>
              <li>Download or delete everything whenever you like.</li>
            </ul>
          </div>
        </section>

        <section id="demo" className="scroll-mt-4 border-t border-line bg-paper">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-14">
            <h2 className="text-[26px] leading-tight font-semibold sm:text-[28px]">Try the demo</h2>
            <p className="mt-2 max-w-xl text-ink-soft">
              Look around with sample data. The people are invented and nothing you enter is saved.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {demos.map(({ href, Icon, title, body, cta }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex flex-col rounded-2xl border border-line bg-chalk p-5 transition-colors hover:border-tape"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-tape-wash text-tape-deep">
                    <Icon size={22} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-1.5 flex-1 text-[15px] text-ink-soft">{body}</p>
                  <span className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-tape">
                    {cta} <ArrowRight size={17} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-5 sm:pt-16">
          <div className="grid gap-6 rounded-2xl bg-ink p-6 text-white sm:p-8 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <p className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">Coming soon</p>
              <h2 className="mt-3 text-[26px] leading-tight font-semibold sm:text-[30px]">For employers with physical jobs</h2>
              <p className="mt-3 text-white/80">
                Recovery days at your workplace for teams in construction, logistics, care and warehousing, with a
                recovery record each worker owns and keeps.
              </p>
              <a
                href={mailto("Workforce recovery programme", "Hi,\n\nI'd like to hear about workforce recovery programmes.\n\nCompany:\nNumber of workers:\n")}
                className="mt-5 inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-4 text-[15px] font-semibold text-ink hover:bg-white/90"
              >
                Register your interest
              </a>
            </div>
            <ul className="space-y-3 text-[15px] text-white/85">
              <li className="rounded-xl bg-white/10 p-3">Hands-on sessions from vetted, insured therapists.</li>
              <li className="rounded-xl bg-white/10 p-3">Workers join by choice and keep their passport if they leave.</li>
              <li className="rounded-xl bg-white/10 p-3">You only ever see group figures, never an individual&apos;s answers.</li>
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-5 sm:py-16">
          <h2 className="mx-auto max-w-xl text-[26px] leading-tight font-semibold sm:text-[32px]">
            Be one of the first therapists on Recovery Loop
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-ink-soft">
            We&apos;re starting with a small group of sports and massage therapists in Birmingham. Accounts open soon.
          </p>
          <ButtonLink href="/join" className="mt-6">
            Register your interest
          </ButtonLink>
        </section>
      </main>

      <SiteFooter note={wellnessDisclaimer} />
    </div>
  );
}
