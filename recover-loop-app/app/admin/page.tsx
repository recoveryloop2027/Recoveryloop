import Link from "next/link";
import { Bot, Braces, CircleCheck, LayoutList, Lightbulb, Lock, LockKeyhole, TrendingUp, TriangleAlert } from "lucide-react";
import { LinkList, LinkRow } from "@/components/release";
import { Notice, PageHeader, Panel, SectionTitle, Stat } from "@/components/ui";
import { dataRequests, verificationQueue } from "@/lib/mock-data";

const health = [
  { name: "Website and app", ok: true, note: "All normal" },
  { name: "Check-in emails", ok: true, note: "212 sent this week, 0 bounced" },
  { name: "AI note drafts", ok: true, note: "Average 6 seconds, 1 fallback this week" },
  { name: "Voice file clean-up", ok: true, note: "All voice files deleted after transcription" },
  { name: "Payments (Stripe)", ok: false, note: "1 failed card payment to follow up" },
];

export default function AdminOverview() {
  return (
    <>
      <PageHeader title="Admin overview" />
      <div className="mb-6">
        <Notice>
          <span className="flex items-start gap-2">
            <Lock size={18} className="mt-0.5 shrink-0" aria-hidden />
            Admins can&apos;t read session notes or passports unless a client or therapist grants support access.
          </span>
        </Notice>
      </div>

      <Panel className="mb-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
        <Stat value="7" label="Therapists in the pilot" />
        <Stat value="118" label="Active clients" />
        <Stat value={String(verificationQueue.length)} label="Waiting for verification" />
        <Stat value={String(dataRequests.filter((d) => d.status !== "Completed").length)} label="Open data requests" />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Panel>
          <SectionTitle>System health</SectionTitle>
          <ul className="divide-y divide-line">
            {health.map((h) => (
              <li key={h.name} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                {h.ok ? (
                  <CircleCheck size={20} className="mt-0.5 shrink-0 text-good" aria-label="OK" />
                ) : (
                  <TriangleAlert size={20} className="mt-0.5 shrink-0 text-warn" aria-label="Needs attention" />
                )}
                <span>
                  <span className="block font-semibold">{h.name}</span>
                  <span className="text-sm text-ink-soft">{h.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <SectionTitle>To do</SectionTitle>
          <ul className="flex flex-col gap-2 text-[15px]">
            <li>
              <Link href="/admin/verification" className="font-semibold text-tape">
                Check {verificationQueue.length} therapists&apos; documents
              </Link>
            </li>
            <li>
              <Link href="/admin/data-requests" className="font-semibold text-tape">
                Handle 2 data requests
              </Link>
            </li>
            <li>
              <Link href="/admin/metrics" className="font-semibold text-tape">
                Review week 4 pilot metrics
              </Link>
            </li>
          </ul>
        </Panel>
      </div>

      <div className="mt-8">
        <SectionTitle>More admin tools</SectionTitle>
        <LinkList>
          <LinkRow href="/admin/growth" Icon={TrendingUp} title="Revenue and funnel" body="Paying therapists, churn, and readers who became members." release="v1" />
          <LinkRow href="/admin/ai" Icon={Bot} title="AI safety" body="Name redaction and the note-quality test set." release="MVP" />
          <LinkRow href="/admin/schema" Icon={Braces} title="Data schema" body="The Recovery Passport Schema and its change log." release="MVP" />
          <LinkRow href="/admin/security" Icon={LockKeyhole} title="Security and access" body="Security baseline, support access grants and the audit log." release="MVP" />
          <LinkRow href="/admin/insights" Icon={Lightbulb} title="Outcome insights" body="Anonymised, opt-in figures for reports and research." release="Later" />
          <LinkRow href="/features" Icon={LayoutList} title="Feature map" body="All 57 features in the specification, with links to each screen." />
        </LinkList>
      </div>
    </>
  );
}
