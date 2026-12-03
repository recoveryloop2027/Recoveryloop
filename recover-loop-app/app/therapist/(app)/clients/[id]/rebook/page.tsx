"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useParams } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { Button, ButtonLink, Field, Panel, cx, inputCls } from "@/components/ui";
import { clients, therapist } from "@/lib/mock-data";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Rebook />
    </Suspense>
  );
}

function Rebook() {
  const { id } = useParams<{ id: string }>();
  const c = clients.find((x) => x.id === id) ?? clients[2];
  const first = c.name.split(" ")[0];
  const [msg, setMsg] = useState(
    `Hi ${first}, it's been a while since your last session on ${c.lastSession}. How's training going? If you'd like to book in, here's my calendar:`,
  );
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="mx-auto max-w-lg py-10 text-center">
        <CircleCheck size={56} className="mx-auto text-good" aria-hidden />
        <h1 className="mt-4 text-[28px] font-semibold">Message sent to {first}</h1>
        <p className="mt-2 text-ink-soft">We&apos;ll show you if they tap your booking link.</p>
        <ButtonLink href="/therapist" className="mt-6">
          Back to clients
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/therapist" className="inline-flex min-h-11 items-center text-sm font-semibold text-tape">
        All clients
      </Link>
      <h1 className="mt-1 mb-2 text-[28px] font-semibold">Send a rebooking message</h1>
      <p className="mb-6 text-ink-soft">
        To {c.name}. Last session {c.lastSession}, {c.daysSince} days ago.
      </p>
      <Panel>
        <Field label="Message" hint="Edit as you like. Your booking link is added at the end.">
          <textarea className={cx(inputCls, "min-h-36 py-3")} value={msg} onChange={(e) => setMsg(e.target.value)} />
        </Field>
        <h2 className="mt-6 mb-2 text-[15px] font-semibold">What {first} will see</h2>
        <div className="rounded-2xl border border-line bg-white p-4">
          <p className="text-sm text-ink-soft">From {therapist.name}, {therapist.business}</p>
          <p className="mt-2 text-[15px]">{msg}</p>
          <span className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-tape px-4 text-[15px] font-semibold text-white">
            Book with {therapist.firstName}
          </span>
        </div>
        <div className="mt-6 flex gap-3">
          <ButtonLink href="/therapist" variant="secondary">
            Cancel
          </ButtonLink>
          <Button className="flex-1 sm:flex-none" onClick={() => setSent(true)}>
            Send by email
          </Button>
        </div>
      </Panel>
    </div>
  );
}
