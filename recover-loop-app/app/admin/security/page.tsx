import { CircleCheck, Clock } from "lucide-react";
import { SpecNote } from "@/components/release";
import { PageHeader, Panel, SectionTitle, cx } from "@/components/ui";
import { auditLog, securityChecks, supportGrants } from "@/lib/mock-extra";

export default function Security() {
  return (
    <>
      <PageHeader title="Security and access" intro="The security baseline, support access that users grant, and every admin action." />
      <SpecNote ids="FD4, FD6" release="MVP" />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <SectionTitle>Security baseline</SectionTitle>
          <ul className="flex flex-col gap-3">
            {securityChecks.map((c) => {
              const done = c.status === "Done";
              return (
                <li key={c.item} className="flex items-start gap-3 text-[15px]">
                  {done ? <CircleCheck size={18} className="mt-0.5 shrink-0 text-good" aria-hidden /> : <Clock size={18} className="mt-0.5 shrink-0 text-warn" aria-hidden />}
                  <span className="flex-1">
                    {c.item}
                    <span className="block text-sm text-ink-soft">
                      {c.status} · {c.when}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel>
            <SectionTitle>Support access</SectionTitle>
            <p className="-mt-1 mb-3 text-sm text-ink-soft">Admins cannot read clinical notes unless a client or therapist grants access. Every grant is logged.</p>
            <ul className="flex flex-col gap-3">
              {supportGrants.map((g) => (
                <li key={g.granted + g.until} className="rounded-xl bg-mist p-3 text-[15px]">
                  <p className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold">Granted by {g.granted}</span>
                    <span className={cx("rounded-full px-2 py-0.5 text-[12px] font-semibold", g.status === "Active" ? "bg-good-wash text-good" : "bg-paper text-ink-soft")}>{g.status}</span>
                  </p>
                  <p className="text-sm text-ink-soft">
                    {g.scope} · until {g.until}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel>
            <SectionTitle>Audit log</SectionTitle>
            <ul className="flex flex-col gap-2 text-[15px]">
              {auditLog.map((a) => (
                <li key={a.when + a.what} className="grid gap-0.5 sm:grid-cols-[7rem_1fr]">
                  <span className="text-sm text-ink-soft">{a.when}</span>
                  <span>
                    <span className="font-semibold">{a.who}:</span> {a.what}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
