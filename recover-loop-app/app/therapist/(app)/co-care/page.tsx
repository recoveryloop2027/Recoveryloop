import Link from "next/link";
import { Bell, Stethoscope } from "lucide-react";
import { SpecNote } from "@/components/release";
import { PageHeader, Panel, Pill } from "@/components/ui";
import { coCareNotes } from "@/lib/mock-extra";

export default function CoCare() {
  const visible = coCareNotes.filter((n) => n.sharedWithTherapist);
  const hidden = coCareNotes.length - visible.length;

  return (
    <>
      <PageHeader title="Co-care notes" intro="Notes added by physios, trainers and other professionals your clients share their passport with." />
      <SpecNote ids="IM5" release="v1">From the 2027 launch. You only see a note if the client allows it.</SpecNote>

      <div className="mb-6 flex items-start gap-2 rounded-xl bg-tape-wash p-3 text-[15px] text-tape-deep">
        <Bell size={18} className="mt-0.5 shrink-0" aria-hidden />
        New: Dr Lucy Ward (Physio) added a note to Sam Patel&apos;s passport on 12 Nov.
      </div>

      <ul className="flex flex-col gap-4">
        {visible.map((n) => (
          <li key={n.id}>
            <Panel>
              <div className="flex flex-wrap items-center gap-2">
                <Stethoscope size={18} className="text-tape" aria-hidden />
                <span className="font-semibold">{n.author}</span>
                <Pill>{n.role}</Pill>
                <span className="text-sm text-ink-soft">on Sam Patel&apos;s passport, {n.date}</span>
              </div>
              <p className="mt-3 text-[15px]">{n.text}</p>
              <Link href="/therapist/clients/c1" className="mt-3 inline-flex min-h-10 items-center text-sm font-semibold text-tape">
                Open Sam&apos;s timeline
              </Link>
            </Panel>
          </li>
        ))}
      </ul>
      {hidden > 0 && <p className="mt-3 text-sm text-ink-soft">{hidden} other note is not shared with you by the client.</p>}
    </>
  );
}
