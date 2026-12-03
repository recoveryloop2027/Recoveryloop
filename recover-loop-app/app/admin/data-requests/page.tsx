import { Button, PageHeader, Panel, SectionTitle, cx } from "@/components/ui";
import { dataRequests } from "@/lib/mock-data";

const audit = [
  { when: "10 Nov, 09:12", who: "Founder", what: "Opened export request for Client #A41F" },
  { when: "6 Nov, 14:30", who: "System", what: "Delete request for Client #7C02 started 7-day grace period" },
  { when: "29 Oct, 11:02", who: "Founder", what: "Completed export for Therapist #19B3" },
];

export default function DataRequests() {
  return (
    <>
      <PageHeader title="Data requests" intro="Exports and deletions under UK GDPR. Respond within one month." />
      <Panel className="mb-8 no-scrollbar overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-[15px]">
          <thead className="text-sm text-ink-soft">
            <tr className="border-b border-line">
              <th className="py-2 pr-3 font-semibold">Who</th>
              <th className="py-2 pr-3 font-semibold">Request</th>
              <th className="py-2 pr-3 font-semibold">Received</th>
              <th className="py-2 pr-3 font-semibold">Due</th>
              <th className="py-2 pr-3 font-semibold">Status</th>
              <th className="py-2" />
            </tr>
          </thead>
          <tbody>
            {dataRequests.map((d) => (
              <tr key={d.id} className="border-b border-line last:border-0">
                <td className="py-3 pr-3 font-medium">{d.user}</td>
                <td className="py-3 pr-3">{d.type}</td>
                <td className="py-3 pr-3 text-ink-soft">{d.received}</td>
                <td className="py-3 pr-3 text-ink-soft">{d.due}</td>
                <td className="py-3 pr-3">
                  <span className={cx("rounded-full px-2.5 py-1 text-[13px] font-semibold", d.status === "Completed" ? "bg-good-wash text-good" : d.status === "Open" ? "bg-warn-wash text-warn" : "bg-mist text-ink-soft")}>
                    {d.status}
                  </span>
                </td>
                <td className="py-3 text-right">
                  {d.status === "Open" && <Button className="min-h-10 text-sm">Prepare export</Button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <SectionTitle>Audit trail</SectionTitle>
      <Panel>
        <ol className="divide-y divide-line">
          {audit.map((a) => (
            <li key={a.when} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:gap-4">
              <span className="w-32 shrink-0 text-sm text-ink-soft">{a.when}</span>
              <span>
                <span className="font-semibold">{a.who}:</span> {a.what}
              </span>
            </li>
          ))}
        </ol>
      </Panel>
    </>
  );
}
