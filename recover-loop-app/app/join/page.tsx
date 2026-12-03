import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PublicFrame } from "@/components/public-frame";
import { ButtonLink, Panel } from "@/components/ui";
import { brand, mailto } from "@/config/brand";

export const metadata: Metadata = {
  title: "Join the pilot",
  description: "Register your interest in the Recovery Loop pilot for sports and massage therapists in Birmingham.",
};

const therapistEmail = mailto(
  "Join the Recovery Loop pilot",
  "Hi,\n\nI'd like to join the Recovery Loop pilot.\n\nMy name:\nBusiness name:\nTown or city:\nWhat I specialise in:\n",
);
const clientEmail = mailto(
  "Tell me when Recovery Loop opens",
  "Hi,\n\nPlease let me know when Recovery Passports are available.\n\nMy name:\n",
);

export default function Join() {
  return (
    <PublicFrame width="max-w-2xl" demo={false}>
      <p className="mt-4 inline-flex items-center rounded-full bg-tape-wash px-3 py-1 text-sm font-semibold text-tape-deep">
        Coming soon
      </p>
      <h1 className="mt-3 text-[30px] leading-tight font-semibold sm:text-[38px]">Join the Birmingham pilot</h1>
      <p className="mt-3 text-[17px] text-ink-soft">
        Accounts aren&apos;t open yet. We&apos;re inviting a small first group of sports and massage therapists, and
        we&apos;ll set each one up personally.
      </p>

      <Panel className="mt-8">
        <h2 className="text-xl font-semibold">I&apos;m a therapist</h2>
        <p className="mt-1.5 text-ink-soft">
          Send us a short email with your name, business and what you specialise in. We&apos;ll reply with next steps.
        </p>
        <ButtonLink href={therapistEmail} className="mt-5 w-full sm:w-auto">
          <Mail size={18} aria-hidden /> Email us to join
        </ButtonLink>
      </Panel>

      <Panel className="mt-4">
        <h2 className="text-xl font-semibold">I&apos;m a client</h2>
        <p className="mt-1.5 text-ink-soft">
          Recovery Passports arrive through your therapist. Ask us to tell you when they&apos;re available.
        </p>
        <ButtonLink href={clientEmail} variant="secondary" className="mt-5 w-full sm:w-auto">
          <Mail size={18} aria-hidden /> Notify me
        </ButtonLink>
      </Panel>

      <p className="mt-6 text-[15px] text-ink-soft">
        Button not opening your email? Write to{" "}
        <a href={`mailto:${brand.contactEmail}`} className="font-semibold break-all text-tape">
          {brand.contactEmail}
        </a>
        .
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/therapist" variant="secondary">
          Try the therapist demo
        </ButtonLink>
        <ButtonLink href="/client" variant="secondary">
          Try the client demo
        </ButtonLink>
      </div>
    </PublicFrame>
  );
}
