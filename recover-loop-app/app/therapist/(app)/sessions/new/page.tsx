"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Keyboard, Mic, Search, Square } from "lucide-react";
import { Button, Notice, PageHeader, Panel, cx, inputCls } from "@/components/ui";
import { clients } from "@/lib/mock-data";

type Step = "pick" | "capture" | "drafting";

export default function NewSession() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("pick");
  const [clientId, setClientId] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [mode, setMode] = useState<"voice" | "type">("voice");
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [hasRecording, setHasRecording] = useState(false);
  const [text, setText] = useState("");
  const client = clients.find((c) => c.id === clientId);
  const aiOff = clientId === "c5"; // Ben said no to AI processing

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);

  useEffect(() => {
    if (step !== "drafting") return;
    const t = setTimeout(() => router.push("/therapist/sessions/demo/review"), 2200);
    return () => clearTimeout(t);
  }, [step, router]);

  if (step === "drafting") {
    return (
      <div className="grid min-h-[50vh] place-items-center text-center">
        <div>
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-tape-wash border-t-tape" aria-hidden />
          <h1 className="mt-5 text-2xl font-semibold">Writing your draft</h1>
          <p className="mt-2 text-ink-soft">Names are removed before anything is sent to the AI.</p>
        </div>
      </div>
    );
  }

  if (step === "pick") {
    const list = clients.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));
    return (
      <>
        <PageHeader title="New session" intro="Who did you just see?" />
        <label className="relative mb-4 block">
          <span className="sr-only">Search clients</span>
          <Search size={18} className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input autoFocus className={cx(inputCls, "pl-10")} placeholder="Search clients" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <ul className="grid gap-2 sm:grid-cols-2">
          {list.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => {
                  setClientId(c.id);
                  setStep("capture");
                  if (c.id === "c5") setMode("type");
                }}
                className="flex min-h-16 w-full items-center justify-between rounded-2xl border border-line bg-paper px-4 text-left hover:border-tape"
              >
                <span>
                  <span className="block font-semibold">{c.name}</span>
                  <span className="text-sm text-ink-soft">Last seen {c.lastSession}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </>
    );
  }

  const mm = String(Math.floor(seconds / 60));
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <>
      <PageHeader title={`Session with ${client?.name}`} intro="Today, 11 Nov. Describe what you worked on and any advice you gave." />

      {aiOff && (
        <div className="mb-4">
          <Notice tone="warn">{client?.name} hasn&apos;t agreed to AI help with notes, so type your note instead. No AI will be used.</Notice>
        </div>
      )}

      {!aiOff && (
        <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl bg-mist p-1" role="tablist">
          {(
            [
              ["voice", "Voice note", Mic],
              ["type", "Type or dictate", Keyboard],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={cx("flex min-h-11 items-center justify-center gap-2 rounded-lg text-[15px] font-semibold", mode === id ? "bg-paper text-ink shadow-sm" : "text-ink-soft")}
            >
              <Icon size={18} aria-hidden /> {label}
            </button>
          ))}
        </div>
      )}

      {mode === "voice" && !aiOff ? (
        <Panel className="flex flex-col items-center py-10 text-center">
          <button
            onClick={() => {
              if (recording) {
                setRecording(false);
                setHasRecording(true);
              } else {
                setSeconds(0);
                setRecording(true);
                setHasRecording(false);
              }
            }}
            aria-label={recording ? "Stop recording" : "Start recording"}
            className={cx(
              "grid h-28 w-28 place-items-center rounded-full text-white transition-transform active:scale-95",
              recording ? "bg-risk" : "bg-tape",
            )}
          >
            {recording ? <Square size={36} fill="currentColor" /> : <Mic size={44} />}
          </button>
          <div className="mt-5 font-display text-4xl font-semibold tabular-nums">
            {mm}:{ss}
          </div>
          <p className="mt-2 max-w-sm text-ink-soft">
            {recording
              ? "Recording. Tap to stop."
              : hasRecording
                ? "Got it. Submit to get your draft, or record again."
                : "Tap to record. About 30 seconds is plenty: what you saw, felt and tested on each side, what you did, and advice given."}
          </p>
          <p className="mt-4 text-sm text-ink-soft">The recording is deleted as soon as it has been turned into text.</p>
        </Panel>
      ) : (
        <Panel>
          <label className="block">
            <span className="mb-1.5 block text-[15px] font-semibold">Session note</span>
            <textarea
              className={cx(inputCls, "min-h-48 py-3")}
              placeholder="e.g. Left calf very tight after a 16k, deep tissue and trigger point. Advised gentle stretches twice a day."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <span className="mt-1 block text-sm text-ink-soft">Tip: use the microphone on your phone keyboard to dictate.</span>
          </label>
        </Panel>
      )}

      <div className="mt-6 flex gap-3">
        <Button variant="secondary" onClick={() => setStep("pick")}>
          Change client
        </Button>
        <Button
          className="flex-1 sm:flex-none"
          disabled={mode === "voice" && !aiOff ? !hasRecording : text.trim().length < 5}
          onClick={() => (aiOff ? router.push("/therapist/sessions/demo/review") : setStep("drafting"))}
        >
          {aiOff ? "Continue to note" : "Get my draft"}
        </Button>
      </div>
    </>
  );
}
