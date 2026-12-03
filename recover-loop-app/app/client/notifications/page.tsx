"use client";

import { useState } from "react";
import { Mail, MessageCircle, Smartphone } from "lucide-react";
import { SpecNote } from "@/components/release";
import { Notice, PageHeader, Panel, SectionTitle, cx } from "@/components/ui";

const channels = [
  { id: "email", label: "Email", detail: "sam.patel@example.com", Icon: Mail },
  { id: "sms", label: "Text message", detail: "07700 900 123", Icon: Smartphone },
  { id: "whatsapp", label: "WhatsApp", detail: "07700 900 123", Icon: MessageCircle },
] as const;

export default function Notifications() {
  const [channel, setChannel] = useState<(typeof channels)[number]["id"]>("sms");
  const [paused, setPaused] = useState(false);

  return (
    <>
      <PageHeader title="How we reach you" intro="Choose how your follow-ups arrive. You can change this or pause them at any time." />
      <SpecNote ids="TK4, PE2" release="v1">Text messages from the 2027 launch; WhatsApp later. The pilot uses email.</SpecNote>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>Send my follow-ups by</SectionTitle>
          <div className="flex flex-col gap-2" role="radiogroup" aria-label="Channel">
            {channels.map(({ id, label, detail, Icon }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={channel === id}
                onClick={() => setChannel(id)}
                className={cx(
                  "flex min-h-14 items-center gap-3 rounded-xl border px-4 text-left",
                  channel === id ? "border-tape bg-tape-wash/60" : "border-line bg-white",
                )}
              >
                <Icon size={20} className="shrink-0 text-tape" aria-hidden />
                <span className="flex-1">
                  <span className="block font-semibold">{label}</span>
                  <span className="text-sm text-ink-soft">{detail}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-soft">Reply STOP to any text to stop them. Messages never include health details: those stay behind the secure link.</p>
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel>
            <SectionTitle>What a message looks like</SectionTitle>
            <div className="rounded-2xl rounded-bl-sm bg-mist p-4 text-[15px]">
              Hi Sam, it&apos;s day 10 since your session with Maya Okafor. How are things feeling? Takes under a minute:
              <span className="mt-1 block font-semibold text-tape">recoveryloop.co.uk/c/7Hq2…</span>
            </div>
          </Panel>

          <Panel>
            <SectionTitle>Pause follow-ups</SectionTitle>
            <label className="flex items-center justify-between gap-4">
              <span className="text-[15px]">Pause all follow-ups from every therapist</span>
              <input type="checkbox" checked={paused} onChange={(e) => setPaused(e.target.checked)} className="h-6 w-6 shrink-0 accent-[#2d4fc4]" />
            </label>
            {paused && (
              <div className="mt-4">
                <Notice tone="warn">Paused. Maya can see that follow-ups are paused, but not why.</Notice>
              </div>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}
