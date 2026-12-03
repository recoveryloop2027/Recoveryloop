import { CircleCheck, CircleX } from "lucide-react";
import { SpecNote } from "@/components/release";
import { PageHeader, Panel, SectionTitle, cx } from "@/components/ui";
import { aiRequests, qualityRuns, redactionSample } from "@/lib/mock-extra";

export default function AiSafety() {
  return (
    <>
      <PageHeader title="AI safety" intro="Names removed before any text reaches the AI, and a test set that must pass before any prompt or model change." />
      <SpecNote ids="TR7, TR10" release="MVP" />

      <section className="mb-8">
        <SectionTitle>Name redaction</SectionTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          <Panel>
            <p className="mb-2 text-sm font-semibold text-ink-soft">What the therapist said (stays with us)</p>
            <p className="text-[15px]">{redactionSample.before}</p>
          </Panel>
          <Panel className="border-tape">
            <p className="mb-2 text-sm font-semibold text-tape-deep">What the AI receives</p>
            <p className="text-[15px]">
              {redactionSample.after.split(/(\[[A-Z]+\])/).map((part, i) =>
                /^\[[A-Z]+\]$/.test(part) ? (
                  <mark key={i} className="rounded bg-tape-wash px-1 font-semibold text-tape-deep">
                    {part}
                  </mark>
                ) : (
                  part
                ),
              )}
            </p>
          </Panel>
        </div>

        <Panel className="mt-4 overflow-x-auto p-0">
          <table className="w-full min-w-[600px] text-left text-[15px]">
            <thead className="border-b border-line bg-mist text-sm text-ink-soft">
              <tr>
                {["When", "Type", "Model", "Prompt", "Tokens", "Items removed"].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {aiRequests.map((r) => (
                <tr key={r.when}>
                  <td className="px-4 py-3">{r.when}</td>
                  <td className="px-4 py-3">{r.type}</td>
                  <td className="px-4 py-3 text-ink-soft">{r.model}</td>
                  <td className="px-4 py-3 font-mono text-sm">{r.prompt}</td>
                  <td className="px-4 py-3 tabular-nums">{r.tokens.toLocaleString("en-GB")}</td>
                  <td className="px-4 py-3 tabular-nums">{r.redacted}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <p className="mt-2 text-sm text-ink-soft">The log holds IDs and counts only. No clinical text or prompt content is stored. Audio is deleted after transcription.</p>
      </section>

      <section id="quality" className="scroll-mt-24">
        <SectionTitle>Note-quality test set</SectionTitle>
        <p className="-mt-2 mb-3 text-sm text-ink-soft">Labelled notes built with the clinical advisor. A release is blocked if any invented finding or diagnostic statement appears.</p>
        <ul className="flex flex-col gap-3">
          {qualityRuns.map((q) => {
            const pass = q.result === "Pass";
            return (
              <li key={q.date}>
                <Panel className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold">
                      {q.prompt} · {q.date}
                    </p>
                    <p className="text-sm text-ink-soft">
                      {q.notes} notes · invented findings {q.invented} · diagnostic words {q.diagnostic} · schema errors {q.schemaErrors} · average edit {q.avgEdit}%
                    </p>
                  </div>
                  <span
                    className={cx(
                      "inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-[13px] font-semibold sm:self-auto",
                      pass ? "bg-good-wash text-good" : "bg-risk-wash text-risk",
                    )}
                  >
                    {pass ? <CircleCheck size={14} aria-hidden /> : <CircleX size={14} aria-hidden />} {q.result}
                  </span>
                </Panel>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
