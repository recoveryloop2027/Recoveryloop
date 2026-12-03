"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BookMarked, CircleAlert, SendHorizontal } from "lucide-react";
import { DemoPlanSwitch, PaidTag, PlanGate } from "@/components/plan-gate";
import { SpecNote } from "@/components/release";
import { Button, PageHeader, Panel, cx, inputCls } from "@/components/ui";
import { wellnessDisclaimer } from "@/copy/wording";
import { answer, suggestedQuestions, type Answer } from "@/lib/history-answers";
import { passportOwner } from "@/lib/mock-data";

type Msg = { from: "you" | "assistant"; text: string; answer?: Answer };

const greeting: Msg = {
  from: "assistant",
  text: `Hi ${passportOwner.firstName}. Ask me anything about your sessions, check-ins and body map. I answer only from your passport and show where each answer came from.`,
};

function Chat() {
  const [msgs, setMsgs] = useState<Msg[]>([greeting]);
  const [draft, setDraft] = useState("");
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (msgs.length > 1) end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msgs]);

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    const a = answer(text);
    setMsgs((m) => [...m, { from: "you", text }, { from: "assistant", text: a.text, answer: a }]);
    setDraft("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  return (
    <Panel className="flex flex-col p-0">
      <div className="flex max-h-[60vh] min-h-[320px] flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={cx("flex", m.from === "you" ? "justify-end" : "justify-start")}>
            <div
              className={cx(
                "max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed",
                m.from === "you" ? "bg-tape text-white" : m.answer?.tone === "risk" ? "bg-risk-wash text-risk" : "bg-mist text-ink",
              )}
            >
              {m.answer?.tone === "risk" && <CircleAlert size={16} className="mb-1" aria-hidden />}
              {m.text}
              {m.answer && m.answer.sources.length > 0 && (
                <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[12px] opacity-80">
                  <BookMarked size={13} aria-hidden /> From: {m.answer.sources.join(" · ")}
                </p>
              )}
            </div>
          </div>
        ))}
        <div ref={end} />
      </div>

      <div className="border-t border-line p-4">
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
          {suggestedQuestions.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => ask(q)}
              className="min-h-10 shrink-0 rounded-full border border-line bg-white px-3 text-sm hover:border-tape hover:text-tape"
            >
              {q}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex gap-2">
          <label className="sr-only" htmlFor="ask">
            Your question
          </label>
          <input
            id="ask"
            className={inputCls}
            placeholder="e.g. How has my lower back been?"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoComplete="off"
          />
          <Button type="submit" aria-label="Ask" className="shrink-0">
            <SendHorizontal size={18} aria-hidden />
          </Button>
        </form>
      </div>
    </Panel>
  );
}

export default function AskHistory() {
  return (
    <>
      <PageHeader title="Ask about my history" intro="Answers from your own sessions, check-ins and body map." action={<PaidTag side="client" />} />
      <SpecNote ids="LE7" release="Later">Premium, from 2029. The demo answers a set of common questions.</SpecNote>
      <DemoPlanSwitch side="client" />
      <PlanGate
        side="client"
        title="Get answers from your own records"
        benefits={["Ask about any area, your progress or your last session", "Every answer shows where it came from", "Stretch ideas matched to you, your therapist's advice first"]}
      >
        <Chat />
      </PlanGate>
      <p className="mt-6 text-sm text-ink-soft">
        {wellnessDisclaimer} Warning signs like numbness or sudden severe pain always get the same fixed safety advice, never an AI answer. Your
        questions aren&apos;t shared with your therapist.
      </p>
    </>
  );
}
