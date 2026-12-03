import { SpecNote } from "@/components/release";
import { PageHeader, Panel, SectionTitle } from "@/components/ui";
import { schemaChanges, schemaFields } from "@/lib/mock-extra";

export default function Schema() {
  return (
    <>
      <PageHeader title="Recovery Passport Schema" intro="Our own versioned data model for a soft-tissue session. Notes, imports and exports all use it." />
      <SpecNote ids="TR6" release="MVP">Internal v0.1 for the pilot; published v1.0 in 2028; FHIR mapping later.</SpecNote>

      <Panel className="mb-6 overflow-x-auto p-0">
        <table className="w-full min-w-[560px] text-left text-[15px]">
          <thead className="border-b border-line bg-mist text-sm text-ink-soft">
            <tr>
              <th className="px-4 py-3 font-semibold">Field</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold">Example</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {schemaFields.map((f) => (
              <tr key={f.field}>
                <td className="px-4 py-3 font-mono text-sm">{f.field}</td>
                <td className="px-4 py-3 text-ink-soft">{f.type}</td>
                <td className="px-4 py-3">{f.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      <Panel>
        <SectionTitle>Change log</SectionTitle>
        <ol className="flex flex-col gap-3">
          {schemaChanges.map((c) => (
            <li key={c.version} className="grid gap-1 sm:grid-cols-[6rem_6rem_1fr]">
              <span className="font-semibold">{c.version}</span>
              <span className="text-sm text-ink-soft">{c.date}</span>
              <span className="text-[15px]">{c.change}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-ink-soft">Every stored note is checked against the schema version it was written in.</p>
      </Panel>
    </>
  );
}
