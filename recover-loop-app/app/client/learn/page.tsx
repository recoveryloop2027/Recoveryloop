import Link from "next/link";
import { CircleCheck, Sparkles } from "lucide-react";
import { ModuleVideoCredit, ModuleVideoPlayer } from "@/components/module-video";
import { SpecNote } from "@/components/release";
import { PageHeader, Panel, Pill, SectionTitle } from "@/components/ui";
import { attachedModules, modules } from "@/lib/mock-extra";

export default function Learn() {
  return (
    <>
      <PageHeader title="From your therapist" intro="Short videos Maya picked for you after your sessions." />
      <SpecNote ids="LE3" release="v2">Your therapist chooses each video from what they found in your session. AI never picks them.</SpecNote>

      <div className="grid gap-4 sm:grid-cols-2">
        {attachedModules.map((a) => {
          const m = modules.find((x) => x.id === a.moduleId)!;
          return (
            <Panel key={a.moduleId} className="flex flex-col">
              <ModuleVideoPlayer title={m.title} video={m.video} />
              <h2 className="mt-4 text-lg font-semibold">{m.title}</h2>
              <div className="mt-2 flex flex-wrap gap-2">
                <Pill>{m.mins} {m.mins === 1 ? "minute" : "minutes"}</Pill>
                <Pill>{m.area}</Pill>
                <Pill>{m.intensity}</Pill>
              </div>
              <p className="mt-3 text-[15px]">
                <span className="font-semibold">{a.attachedBy.split(" ")[0]} says:</span> {a.note}
              </p>
              <ModuleVideoCredit video={m.video} />
              <p className="mt-auto pt-3 text-sm text-ink-soft">
                Added {a.date}. Checked by our clinical advisor on {m.signedOff}.
              </p>
              {a.watched && (
                <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-good">
                  <CircleCheck size={16} aria-hidden /> Watched
                </p>
              )}
            </Panel>
          );
        })}
      </div>

      <Panel className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <SectionTitle>Want more?</SectionTitle>
          <p className="-mt-2 text-sm text-ink-soft">Premium has a larger library sequenced to your activities and areas.</p>
        </div>
        <Link href="/client/plus" className="inline-flex min-h-11 items-center gap-2 font-semibold text-tape">
          <Sparkles size={18} aria-hidden /> See Premium
        </Link>
      </Panel>
    </>
  );
}
