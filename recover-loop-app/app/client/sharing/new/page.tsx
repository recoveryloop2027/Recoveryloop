"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck, Copy } from "lucide-react";
import { Button, ButtonLink, Field, Panel, cx, inputCls } from "@/components/ui";
import { consents } from "@/copy/wording";

const roles = ["Physio", "Personal trainer", "Coach", "Massage therapist", "Other"];
const expiries = ["7 days", "30 days", "90 days"];
const scopes = [
  { id: "summaries", label: "Session summaries", body: "What each session focused on and the home care advice." },
  { id: "all", label: "Summaries and check-ins", body: "Also includes your comfort and activity scores over time." },
];

export default function NewShare() {
  const [role, setRole] = useState("Physio");
  const [expiry, setExpiry] = useState("30 days");
  const [scope, setScope] = useState("summaries");
  const [agree, setAgree] = useState(false);
  const [done, setDone] = useState(false);
  const sharing = consents.find((c) => c.type === "SHARING")!;

  if (done) {
    return (
      <div className="mx-auto max-w-lg py-8 text-center">
        <CircleCheck size={56} className="mx-auto text-good" aria-hidden />
        <h1 className="mt-4 text-[28px] font-semibold">Passport shared</h1>
        <p className="mt-2 text-ink-soft">
          We&apos;ve emailed a secure link to Dr Lucy Ward. It works for {expiry}, and you can stop it any time.
        </p>
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-line bg-white p-2 pl-4 text-left text-sm">
          <span className="flex-1 truncate text-ink-soft">recoverloop.app/share/k7Qf…9xZ</span>
          <Button variant="secondary" className="min-h-10">
            <Copy size={16} aria-hidden /> Copy link
          </Button>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <ButtonLink href="/client/sharing">Done</ButtonLink>
          <ButtonLink href="/share/demo" variant="secondary">
            See what they see
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/client/sharing" className="inline-flex min-h-11 items-center text-sm font-semibold text-tape">
        Sharing
      </Link>
      <h1 className="mt-1 mb-6 text-[28px] font-semibold">Share my passport</h1>
      <Panel>
        <div className="flex flex-col gap-5">
          <Field label="Their name">
            <input className={inputCls} defaultValue="Dr Lucy Ward" />
          </Field>
          <Field label="Their email">
            <input type="email" className={inputCls} defaultValue="lucy@example.com" />
          </Field>
          <fieldset>
            <legend className="mb-2 text-[15px] font-semibold">They are my…</legend>
            <div className="flex flex-wrap gap-2">
              {roles.map((r) => (
                <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)}
                  className={cx("min-h-10 rounded-full border px-3.5 text-sm font-medium", role === r ? "border-tape bg-tape-wash text-tape-deep" : "border-line bg-white text-ink-soft")}>
                  {r}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-[15px] font-semibold">What can they see?</legend>
            <div className="flex flex-col gap-2">
              {scopes.map((s) => (
                <label key={s.id} className={cx("flex cursor-pointer gap-3 rounded-xl border p-3", scope === s.id ? "border-tape bg-tape-wash/50" : "border-line")}>
                  <input type="radio" name="scope" className="mt-1 h-5 w-5 accent-[#2d4fc4]" checked={scope === s.id} onChange={() => setScope(s.id)} />
                  <span>
                    <span className="block font-semibold">{s.label}</span>
                    <span className="text-sm text-ink-soft">{s.body}</span>
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-2 text-sm text-ink-soft">Your therapist&apos;s private notes are never shared.</p>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-[15px] font-semibold">For how long?</legend>
            <div className="grid grid-cols-3 gap-2">
              {expiries.map((e) => (
                <button key={e} type="button" aria-pressed={expiry === e} onClick={() => setExpiry(e)}
                  className={cx("min-h-12 rounded-xl border text-[15px] font-semibold", expiry === e ? "border-ink bg-ink text-white" : "border-line bg-white")}>
                  {e}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="flex gap-3 rounded-xl bg-mist p-3">
            <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-[#2d4fc4]" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span className="text-[15px]">
              <span className="font-semibold">I agree to share my passport.</span> This is the first time you&apos;re sharing, so we need your
              permission. {sharing.title} can be withdrawn in Privacy at any time.
            </span>
          </label>
          <Button disabled={!agree} onClick={() => setDone(true)}>
            Share for {expiry}
          </Button>
        </div>
      </Panel>
    </div>
  );
}
