"use client";

import { useState } from "react";
import { CircleAlert, CircleCheck, FileSpreadsheet, Upload } from "lucide-react";
import { Button, ButtonLink, Field, Notice, PageHeader, Panel, cx, inputCls } from "@/components/ui";

const sampleRows = [
  { name: "Priya Shah", email: "priya.shah@example.com", phone: "07700 900123", issue: null },
  { name: "Owen Davies", email: "owen.d@example.com", phone: "07700 900456", issue: null },
  { name: "Hannah Clarke", email: "hannah.c@example.com", phone: "07700 900789", issue: "Already a client (same email)" },
  { name: "Megan Ross", email: "", phone: "07700 900321", issue: "No email address" },
  { name: "Jordan Lee", email: "jordan.lee@example.com", phone: "", issue: null },
];
const csvColumns = ["Client name", "First name", "Last name", "Email address", "Mobile", "Last visit"];

type ImportStep = "upload" | "map" | "preview" | "done";

export default function AddClients() {
  const [tab, setTab] = useState<"one" | "csv">("one");
  const [invited, setInvited] = useState(false);
  const [step, setStep] = useState<ImportStep>("upload");
  const [source, setSource] = useState("Fresha");
  const steps: ImportStep[] = ["upload", "map", "preview", "done"];
  const good = sampleRows.filter((r) => !r.issue).length;

  return (
    <>
      <PageHeader title="Add clients" intro="Clients get an invite to their own Recovery Passport. Nothing is sent until you choose to." />

      <div className="mb-6 grid max-w-md grid-cols-2 gap-1 rounded-xl bg-mist p-1" role="tablist">
        {(
          [
            ["one", "Add one client"],
            ["csv", "Import from a file"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cx("min-h-11 rounded-lg text-[15px] font-semibold", tab === id ? "bg-paper text-ink shadow-sm" : "text-ink-soft")}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "one" &&
        (invited ? (
          <Panel className="max-w-xl">
            <CircleCheck size={40} className="text-good" aria-hidden />
            <h2 className="mt-3 text-xl font-semibold">Invite sent to Priya</h2>
            <p className="mt-1 text-ink-soft">
              They&apos;ll get an email to set up their passport and choose what they agree to. You&apos;ll see them as &ldquo;Invited&rdquo; until they accept.
            </p>
            <Button variant="secondary" className="mt-5" onClick={() => setInvited(false)}>
              Add another client
            </Button>
          </Panel>
        ) : (
          <Panel className="max-w-xl">
            <div className="flex flex-col gap-4">
              <Field label="Full name">
                <input className={inputCls} defaultValue="Priya Shah" />
              </Field>
              <Field label="Email" hint="The invite goes here.">
                <input type="email" className={inputCls} defaultValue="priya.shah@example.com" />
              </Field>
              <Field label="Mobile (optional)">
                <input className={inputCls} placeholder="07700 900000" />
              </Field>
              <label className="flex min-h-11 items-center gap-3">
                <input type="checkbox" className="h-5 w-5 accent-[#2d4fc4]" defaultChecked />
                Send the invite now
              </label>
              <Button onClick={() => setInvited(true)}>Add client</Button>
            </div>
          </Panel>
        ))}

      {tab === "csv" && (
        <>
          <ol className="mb-6 flex flex-wrap gap-2 text-sm" aria-label="Import steps">
            {["Upload", "Match columns", "Check", "Done"].map((l, i) => (
              <li
                key={l}
                className={cx(
                  "rounded-full px-3 py-1.5 font-semibold",
                  steps.indexOf(step) === i ? "bg-ink text-white" : steps.indexOf(step) > i ? "bg-tape-wash text-tape-deep" : "bg-mist text-ink-soft",
                )}
              >
                {i + 1}. {l}
              </li>
            ))}
          </ol>

          {step === "upload" && (
            <Panel className="max-w-2xl">
              <Field label="Where is the file from?">
                <select className={inputCls} value={source} onChange={(e) => setSource(e.target.value)}>
                  <option>Fresha</option>
                  <option>MassageHub</option>
                  <option>Other spreadsheet (CSV)</option>
                </select>
              </Field>
              <button
                onClick={() => setStep("map")}
                className="mt-5 flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-line bg-white px-6 py-10 text-center hover:border-tape"
              >
                <Upload size={32} className="text-tape" aria-hidden />
                <span className="font-semibold">Choose a CSV file</span>
                <span className="text-sm text-ink-soft">In {source}, export your client list as CSV, then pick it here.</span>
              </button>
            </Panel>
          )}

          {step === "map" && (
            <Panel className="max-w-2xl">
              <p className="mb-4 flex items-center gap-2 text-ink-soft">
                <FileSpreadsheet size={18} aria-hidden /> fresha-clients-nov.csv, 46 rows
              </p>
              <div className="flex flex-col gap-4">
                {[
                  ["Name", "Client name"],
                  ["Email", "Email address"],
                  ["Phone", "Mobile"],
                ].map(([ours, theirs]) => (
                  <div key={ours} className="grid grid-cols-[110px_1fr] items-center gap-3">
                    <span className="font-semibold">{ours}</span>
                    <select className={inputCls} defaultValue={theirs} aria-label={`Column for ${ours}`}>
                      {csvColumns.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                      <option>Don&apos;t import</option>
                    </select>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <Button variant="secondary" onClick={() => setStep("upload")}>
                  Back
                </Button>
                <Button onClick={() => setStep("preview")}>Check the rows</Button>
              </div>
            </Panel>
          )}

          {step === "preview" && (
            <Panel>
              <p className="mb-4 text-ink-soft">
                Showing 5 of 46 rows. <strong className="text-ink">44 ready</strong>, 2 need attention.
              </p>
              <div className="no-scrollbar overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-[15px]">
                  <thead className="text-sm text-ink-soft">
                    <tr className="border-b border-line">
                      <th className="py-2 pr-3 font-semibold">Name</th>
                      <th className="py-2 pr-3 font-semibold">Email</th>
                      <th className="py-2 pr-3 font-semibold">Phone</th>
                      <th className="py-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleRows.map((r) => (
                      <tr key={r.name} className="border-b border-line last:border-0">
                        <td className="py-3 pr-3 font-medium">{r.name}</td>
                        <td className="py-3 pr-3 text-ink-soft">{r.email || "Missing"}</td>
                        <td className="py-3 pr-3 text-ink-soft">{r.phone || "None"}</td>
                        <td className="py-3">
                          {r.issue ? (
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-warn">
                              <CircleAlert size={15} aria-hidden /> {r.issue}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-good">
                              <CircleCheck size={15} aria-hidden /> Ready
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4">
                <Notice>Rows with a problem are skipped. Imported clients are not contacted until you send invites.</Notice>
              </div>
              <div className="mt-6 flex gap-3">
                <Button variant="secondary" onClick={() => setStep("map")}>
                  Back
                </Button>
                <Button onClick={() => setStep("done")}>Import 44 clients</Button>
              </div>
            </Panel>
          )}

          {step === "done" && (
            <Panel className="max-w-xl">
              <CircleCheck size={40} className="text-good" aria-hidden />
              <h2 className="mt-3 text-xl font-semibold">44 clients imported</h2>
              <p className="mt-1 text-ink-soft">
                No one has been contacted yet. Send invites when you&apos;re ready, all at once or one by one. (This demo shows {good} sample rows.)
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button>Send 44 invites</Button>
                <ButtonLink href="/therapist" variant="secondary">
                  Not now
                </ButtonLink>
              </div>
            </Panel>
          )}
        </>
      )}
    </>
  );
}
