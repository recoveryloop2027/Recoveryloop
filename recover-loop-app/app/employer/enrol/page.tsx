import Link from "next/link";
import { Copy, Printer, QrCode } from "lucide-react";
import { GroupRule } from "@/components/group-figures";
import { SpecNote } from "@/components/release";
import { Button, PageHeader, Panel, SectionTitle, Stat } from "@/components/ui";
import { employer as e } from "@/lib/mock-extra";

export default function Enrol() {
  return (
    <>
      <PageHeader title="Invite your workers" intro="Put the poster up in the welfare cabin, or share the code. Joining is voluntary and takes under 3 minutes." />
      <SpecNote ids="EM1" release="v1">Part of the September 2027 employer pilot kit.</SpecNote>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Panel className="flex flex-col items-center text-center">
          <div className="grid h-44 w-44 place-items-center rounded-2xl border-4 border-ink bg-white">
            <QrCode size={120} strokeWidth={1.2} aria-label="QR code to join" />
          </div>
          <p className="mt-4 text-sm text-ink-soft">Or go to recoveryloop.co.uk/work and enter</p>
          <p className="mt-1 font-display text-3xl font-semibold tracking-wider">{e.code}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button variant="secondary">
              <Printer size={18} aria-hidden /> Print poster
            </Button>
            <Button variant="secondary">
              <Copy size={18} aria-hidden /> Copy link
            </Button>
          </div>
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel className="grid grid-cols-2 gap-6">
            <Stat value={String(e.joined)} label="Workers joined" />
            <Stat value={String(e.workers)} label="Workers on site" />
          </Panel>
          <Panel>
            <SectionTitle>What workers are told</SectionTitle>
            <ul className="list-disc pl-5 text-[15px]">
              <li>The passport is yours. You keep it if you leave the job.</li>
              <li>Your employer will never see your answers, only group totals.</li>
              <li>You can leave the programme at any time without losing your passport.</li>
            </ul>
            <Link href="/work/demo" className="mt-4 inline-flex min-h-11 items-center font-semibold text-tape">
              See what a worker sees
            </Link>
          </Panel>
        </div>
      </div>
      <div className="mt-6">
        <GroupRule />
      </div>
    </>
  );
}
