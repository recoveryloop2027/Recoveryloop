import { CalendarDays } from "lucide-react";
import { tensionLabels } from "@/copy/wording";
import type { SessionSummary } from "@/lib/mock-data";
import { spotLabel, type SpotKey } from "@/lib/regions";
import { tensionColors } from "@/lib/body-colors";
import { HomeCareList } from "./home-care";
import { ButtonLink, Panel } from "./ui";
import { therapist } from "@/lib/mock-data";

export function TherapistCard() {
  return (
    <Panel className="flex flex-col gap-4 border-tape/30 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-tape font-display text-lg font-semibold text-white">MO</span>
        <div>
          <p className="text-sm text-ink-soft">My therapist</p>
          <p className="text-lg font-semibold">{therapist.name}</p>
          <p className="text-sm text-ink-soft">{therapist.business}, {therapist.city}</p>
        </div>
      </div>
      <ButtonLink href={therapist.bookingUrl} target="_blank" rel="noreferrer">
        <CalendarDays size={18} aria-hidden /> Book again
      </ButtonLink>
    </Panel>
  );
}

export function SessionTimeline({ items }: { items: SessionSummary[] }) {
  return (
    <ol className="relative flex flex-col gap-4 border-l-2 border-line pl-6">
      {items.map((s) => (
        <li key={s.id} className="relative">
          <span className="absolute top-1.5 -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-paper bg-tape" aria-hidden />
          <Panel>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">{s.date}</h3>
              <span className="text-sm text-ink-soft">Recorded by {s.therapist}</span>
            </div>
            <p className="mt-2 text-[15px] leading-relaxed">{s.summary}</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Areas worked on">
              {(Object.entries(s.spots) as [SpotKey, number][]).map(([k, t]) => (
                <li key={k} className="inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[13px]">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: tensionColors[t] }} aria-hidden />
                  {spotLabel(k)}
                  <span className="text-ink-soft">({tensionLabels[t].toLowerCase()} tension)</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 mb-1.5 text-sm font-semibold">Home care</p>
            <HomeCareList items={s.homeCare} compact />
          </Panel>
        </li>
      ))}
    </ol>
  );
}
