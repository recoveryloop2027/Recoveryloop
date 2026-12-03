import type { Metadata } from "next";
import { LockKeyhole } from "lucide-react";
import { PublicFrame } from "@/components/public-frame";
import { ButtonLink, Panel } from "@/components/ui";

export const metadata: Metadata = { title: "Sign in" };

// Real sign-in arrives with accounts. Until then this page says so plainly.
export default function SignIn() {
  return (
    <PublicFrame demo={false}>
      <Panel className="mt-6 text-center">
        <LockKeyhole size={44} className="mx-auto text-tape" aria-hidden />
        <p className="mt-4 inline-flex items-center rounded-full bg-tape-wash px-3 py-1 text-sm font-semibold text-tape-deep">
          Coming soon
        </p>
        <h1 className="mt-3 text-[26px] font-semibold">Sign-in isn&apos;t open yet</h1>
        <p className="mx-auto mt-2 max-w-sm text-ink-soft">
          Accounts aren&apos;t available yet. Register your interest and we&apos;ll email you as soon as you can sign in.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <ButtonLink href="/join">Register your interest</ButtonLink>
          <ButtonLink href="/therapist" variant="secondary">
            Try the therapist demo
          </ButtonLink>
          <ButtonLink href="/client" variant="secondary">
            Try the client demo
          </ButtonLink>
        </div>
      </Panel>
    </PublicFrame>
  );
}
