"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import { Button, PageHeader, Panel, cx } from "@/components/ui";
import { verificationQueue } from "@/lib/mock-data";

export default function Verification() {
  const [decisions, setDecisions] = useState<Record<string, "verified" | "rejected">>({});

  return (
    <>
      <PageHeader title="Therapist verification" intro="Check qualification and insurance before a therapist can invite real clients." />
      <ul className="flex flex-col gap-4">
        {verificationQueue.map((v) => {
          const d = decisions[v.id];
          const expired = v.insuranceExpiry.startsWith("Expired");
          return (
            <li key={v.id}>
              <Panel>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold">{v.name}</h2>
                    <p className="text-sm text-ink-soft">
                      {v.business}, {v.city}. Sent {v.submitted}.
                    </p>
                    <dl className="mt-3 grid gap-1 text-[15px] sm:grid-cols-[150px_1fr]">
                      <dt className="text-ink-soft">Qualification</dt>
                      <dd>{v.qualification}</dd>
                      <dt className="text-ink-soft">Insurance</dt>
                      <dd className={cx(expired && "font-semibold text-risk")}>{v.insuranceExpiry}</dd>
                    </dl>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button variant="ghost" className="min-h-10 px-3 text-sm">
                        <FileText size={16} aria-hidden /> Qualification.pdf
                      </Button>
                      <Button variant="ghost" className="min-h-10 px-3 text-sm">
                        <FileText size={16} aria-hidden /> Insurance.pdf
                      </Button>
                    </div>
                  </div>
                  {d ? (
                    <span className={cx("rounded-full px-3 py-1.5 text-sm font-semibold", d === "verified" ? "bg-good-wash text-good" : "bg-risk-wash text-risk")}>
                      {d === "verified" ? "Verified" : "Rejected, therapist emailed"}
                    </span>
                  ) : (
                    <div className="flex gap-2">
                      <Button variant="secondary" className="min-h-10" onClick={() => setDecisions({ ...decisions, [v.id]: "rejected" })}>
                        Reject
                      </Button>
                      <Button className="min-h-10" disabled={expired} onClick={() => setDecisions({ ...decisions, [v.id]: "verified" })}>
                        Verify
                      </Button>
                    </div>
                  )}
                </div>
              </Panel>
            </li>
          );
        })}
      </ul>
    </>
  );
}
