import { Gift } from "lucide-react";
import { SpecNote } from "@/components/release";
import { Notice, PageHeader, Panel, Stat, cx } from "@/components/ui";
import { referrals } from "@/lib/mock-extra";

export default function Referrals() {
  const credited = referrals.filter((r) => r.status === "Credited").length;
  return (
    <>
      <PageHeader title="Referral credit" intro="When a client you looked after books with another network therapist through their passport, you get the credit." />
      <SpecNote ids="IM6" release="v2">Non-cash credit first. Cash fees only after a legal check.</SpecNote>

      <Panel className="mb-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
        <Stat value={String(referrals.length)} label="Clients referred on" />
        <Stat value={String(credited)} label="Free months of Premium earned" />
        <Stat value="6" label="Yearly cap" />
      </Panel>

      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
        {referrals.map((r) => (
          <li key={r.client + r.date} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">
                {r.client} → {r.to}
              </p>
              <p className="text-sm text-ink-soft">{r.date}</p>
            </div>
            <span
              className={cx(
                "inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-[13px] font-semibold sm:self-auto",
                r.status === "Credited" ? "bg-good-wash text-good" : "bg-warn-wash text-warn",
              )}
            >
              <Gift size={14} aria-hidden /> {r.status === "Credited" ? r.credit : r.status}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-3">
        <Notice>Credit is added only after the new therapist approves a first session with the client. It appears on your next invoice.</Notice>
        <p className="text-sm text-ink-soft">Clients are told, in plain words, that a referral credit exists.</p>
      </div>
    </>
  );
}
