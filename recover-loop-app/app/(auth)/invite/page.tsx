import { PublicFrame } from "@/components/public-frame";
import { ButtonLink, Panel } from "@/components/ui";
import { LoopStrip } from "@/components/loop-strip";
import { therapist } from "@/lib/mock-data";

export default function Invite() {
  return (
    <PublicFrame width="max-w-2xl">
      <Panel className="mt-4">
        <p className="text-ink-soft">
          {therapist.name} from {therapist.business} has invited you
        </p>
        <h1 className="mt-1 text-[30px] leading-tight font-semibold">Your Recovery Passport</h1>
        <p className="mt-3 text-[16px] text-ink-soft">
          A simple record of your sessions, written in plain English. It&apos;s yours: you choose who sees it, and you can
          download or delete it whenever you like.
        </p>
        <div className="my-8">
          <LoopStrip />
        </div>
        <ButtonLink href="/consent" className="w-full sm:w-auto">
          Set up my passport
        </ButtonLink>
        <p className="mt-3 text-sm text-ink-soft">Free for clients. Takes about a minute.</p>
      </Panel>
    </PublicFrame>
  );
}
