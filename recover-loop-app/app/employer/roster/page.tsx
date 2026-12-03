import { BadgeCheck, CalendarPlus } from "lucide-react";
import { Bar, SpecNote } from "@/components/release";
import { Button, PageHeader, Panel, Pill } from "@/components/ui";
import { onsiteDays } from "@/lib/mock-extra";

export default function Roster() {
  return (
    <>
      <PageHeader
        title="On-site days"
        intro="Recovery days at your site, run by vetted network therapists (Level 3 or above, insured)."
        action={
          <Button>
            <CalendarPlus size={18} aria-hidden /> Request a day
          </Button>
        }
      />
      <SpecNote ids="EM4" release="v2">Roster tool planned. Until then days are arranged by the founder.</SpecNote>

      <ul className="flex flex-col gap-4">
        {onsiteDays.map((d) => (
          <li key={d.date}>
            <Panel>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-[17px] font-semibold">{d.date}</p>
                  <p className="text-sm text-ink-soft">{d.place} · 20-minute seated sessions</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {d.therapists.map((t) => (
                      <Pill key={t}>
                        <BadgeCheck size={14} className="mr-1 text-good" aria-hidden /> {t}
                      </Pill>
                    ))}
                  </div>
                </div>
                <div className="sm:w-56">
                  <div className="mb-1 flex justify-between text-sm">
                    <span>Slots booked</span>
                    <span className="font-semibold">
                      {d.booked} / {d.slots}
                    </span>
                  </div>
                  <Bar value={d.booked} max={d.slots} tone={d.booked / d.slots > 0.8 ? "good" : "tape"} />
                </div>
              </div>
            </Panel>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-soft">
        Workers book a slot from their own passport. You see how many slots are booked, never who booked them.
      </p>
    </>
  );
}
