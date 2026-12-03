import { HistoryViewSwitch, RecoveryStory, StorySummary } from "@/components/history";
import { PageHeader } from "@/components/ui";
import { wellnessDisclaimer } from "@/copy/wording";

export default function History() {
  return (
    <>
      <PageHeader title="My history" intro="Every session from start to finish: how you felt before, what was done, and how it felt afterwards." />
      <HistoryViewSwitch active="story" />
      <div className="mb-6">
        <StorySummary />
      </div>
      <RecoveryStory />
      <p className="mt-8 text-sm text-ink-soft">{wellnessDisclaimer}</p>
    </>
  );
}
