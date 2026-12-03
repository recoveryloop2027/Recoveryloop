"use client";

/*
  Safety check used before a session and in every follow-up.
  Fixed questions, fixed rules and fixed wording (copy/wording.ts). No AI.
  - A "Yes" to a red question opens a full-screen call screen straight away, and is recorded
    at once so the therapist is told even if the client leaves.
  - A "Yes" to an amber question shows its advice under the question.
  - The pregnancy question is "info": it tells the therapist, and pauses nothing.
*/

import { useEffect, useRef, useState } from "react";
import { Phone, TriangleAlert } from "lucide-react";
import {
  safetyQuestionsFor,
  safetyResult,
  safetyTimeFrame,
  type SafetyContext,
  type SafetyQuestion,
} from "@/copy/wording";
import { cx } from "./ui";

export type SafetyAnswers = Record<string, "yes" | "no">;
export type SafetyStatus = "green" | "amber" | "red";

export function safetyStatus(questions: SafetyQuestion[], answers: SafetyAnswers): SafetyStatus {
  const yes = questions.filter((q) => answers[q.id] === "yes");
  if (yes.some((q) => q.level === "red")) return "red";
  if (yes.some((q) => q.level === "amber")) return "amber";
  return "green";
}

export function SafetyCheck({
  title,
  askPregnancy,
  context = "before",
  firstVisitHint = false,
  answers,
  onChange,
}: {
  title: string;
  askPregnancy: boolean;
  context?: SafetyContext;
  firstVisitHint?: boolean;
  answers: SafetyAnswers;
  onChange: (a: SafetyAnswers) => void;
}) {
  const questions = safetyQuestionsFor(askPregnancy, context);
  const [emergency, setEmergency] = useState<SafetyQuestion | null>(null);
  const done = questions.filter((q) => answers[q.id]).length;

  const answer = (q: SafetyQuestion, v: "yes" | "no") => {
    onChange({ ...answers, [q.id]: v });
    if (v === "yes" && q.emergency) setEmergency(q);
  };

  const undo = () => {
    if (!emergency) return;
    const next = { ...answers };
    delete next[emergency.id];
    onChange(next);
    setEmergency(null);
  };

  return (
    <section className="rounded-2xl border border-line bg-paper p-5">
      <h2 className="text-[17px] font-semibold">{title}</h2>
      <p className="mt-1 text-[17px] font-semibold">{safetyTimeFrame.heading}</p>
      {firstVisitHint && <p className="mt-0.5 text-sm text-ink-soft">{safetyTimeFrame.firstVisit}</p>}
      <p className="mt-2 text-sm font-semibold text-tape" aria-live="polite">
        {done} of {questions.length} answered
      </p>
      <ul className="mt-2">
        {questions.map((q) => {
          const v = answers[q.id];
          return (
            <li key={q.id} className="border-t border-line py-4 first:border-t-0">
              <p id={`q-${q.id}`} className="text-[16px]">
                {q.text}
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5" role="radiogroup" aria-labelledby={`q-${q.id}`}>
                {(["no", "yes"] as const).map((opt) => {
                  const on = v === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => answer(q, opt)}
                      className={cx(
                        "min-h-12 rounded-xl border-[1.5px] text-[16px] font-semibold",
                        !on && "border-line bg-white text-ink",
                        on && opt === "no" && "border-tape bg-tape-wash text-tape-deep",
                        on && opt === "yes" && q.level === "red" && "border-risk bg-risk-wash text-risk",
                        on && opt === "yes" && q.level === "amber" && "border-warn bg-warn-wash text-warn",
                        on && opt === "yes" && q.level === "info" && "border-tape bg-tape-wash text-tape-deep",
                      )}
                    >
                      {opt === "yes" ? "Yes" : "No"}
                    </button>
                  );
                })}
              </div>
              {v === "yes" && (
                <p
                  role={q.level === "info" ? undefined : "alert"}
                  className={cx(
                    "mt-2.5 rounded-xl border-l-4 px-3.5 py-2.5 text-[15px]",
                    q.level === "red" && "border-risk bg-risk-wash text-risk",
                    q.level === "amber" && "border-warn bg-warn-wash text-warn",
                    q.level === "info" && "border-tape bg-tape-wash text-tape-deep",
                  )}
                >
                  {q.advice}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      {emergency?.emergency && <EmergencyScreen q={emergency} onMistake={undo} onClose={() => setEmergency(null)} />}
    </section>
  );
}

/** Full-screen call screen for a red answer. */
function EmergencyScreen({ q, onMistake, onClose }: { q: SafetyQuestion; onMistake: () => void; onClose: () => void }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    titleRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  const e = q.emergency!;
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="em-title"
      aria-describedby="em-text"
      className="fixed inset-0 z-50 flex flex-col justify-center bg-risk px-6 pt-8 pb-[calc(24px+env(safe-area-inset-bottom))] text-center text-white"
    >
      <TriangleAlert size={44} className="mx-auto" aria-hidden />
      <h2 id="em-title" ref={titleRef} tabIndex={-1} className="mt-4 text-[28px] font-semibold text-white">
        {e.title}
      </h2>
      <p id="em-text" className="mx-auto mt-3 mb-7 max-w-md text-[17px]">
        {e.text}
      </p>
      <div className="mx-auto flex w-full max-w-md flex-col gap-3">
        {e.calls.map((c, i) => (
          <a
            key={c.number}
            href={`tel:${c.number}`}
            className={cx(
              "flex min-h-14 items-center justify-center gap-2 rounded-2xl text-[19px] font-bold",
              i === 0 ? "bg-white text-risk" : "border-2 border-white text-white",
            )}
          >
            <Phone size={20} aria-hidden /> {c.label}
          </a>
        ))}
      </div>
      <button type="button" onClick={onMistake} className="mx-auto mt-6 min-h-11 text-[15px] text-white underline underline-offset-2">
        {safetyResult.mistake}
      </button>
    </div>
  );
}

/** What the client sees after sending, when an answer needs action. */
export function SafetyOutcome({ status, questions, answers }: { status: Exclude<SafetyStatus, "green">; questions: SafetyQuestion[]; answers: SafetyAnswers }) {
  const r = safetyResult[status];
  const yes = questions.filter((q) => answers[q.id] === "yes" && q.level !== "info" && (status === "amber" || q.level === "red"));
  return (
    <div role="alert" className={cx("rounded-2xl border-2 p-5", status === "red" ? "border-risk bg-risk-wash" : "border-warn bg-warn-wash")}>
      <TriangleAlert size={34} className={status === "red" ? "text-risk" : "text-warn"} aria-hidden />
      <h1 className={cx("mt-3 text-2xl font-semibold", status === "red" ? "text-risk" : "text-warn")}>{r.title}</h1>
      <p className="mt-2 text-[16px]">{r.body}</p>
      <ul className="mt-3 list-disc pl-5 text-[15px]">
        {yes.map((q) => (
          <li key={q.id}>{q.advice}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        {status === "red" ? (
          <a href="tel:999" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-risk px-4 font-semibold text-white">
            <Phone size={18} aria-hidden /> Call 999
          </a>
        ) : null}
        <a href="tel:111" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-paper px-4 font-semibold text-ink">
          <Phone size={18} aria-hidden /> Call NHS 111
        </a>
      </div>
      <p className="mt-4 text-sm text-ink-soft">{safetyResult.footer}</p>
    </div>
  );
}
