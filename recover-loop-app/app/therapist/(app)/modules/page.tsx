"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { ModuleVideoCredit, ModuleVideoPlayer } from "@/components/module-video";
import { SpecNote } from "@/components/release";
import { Button, PageHeader, Panel, Pill, cx } from "@/components/ui";
import { clients } from "@/lib/mock-data";
import { attachedModules, modules } from "@/lib/mock-extra";

const areas = ["All", ...Array.from(new Set(modules.map((m) => m.area)))];

export default function ModuleLibrary() {
  const [area, setArea] = useState("All");
  const [client, setClient] = useState("c1");
  const [attached, setAttached] = useState<string[]>(attachedModules.map((a) => a.moduleId));
  const list = modules.filter((m) => area === "All" || m.area === area);
  const name = clients.find((c) => c.id === client)!.name;

  return (
    <>
      <PageHeader title="Module library" intro="Short self-massage and mobility videos, all under 7 minutes. You choose what each client gets." />
      <SpecNote ids="LE3" release="v2">Starter library of 15–20 modules in 2028. AI never picks a module.</SpecNote>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="-mx-4 flex gap-2 no-scrollbar overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {areas.map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={area === a}
              onClick={() => setArea(a)}
              className={cx("min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold", area === a ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink-soft")}
            >
              {a}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          For
          <select value={client} onChange={(e) => setClient(e.target.value)} className="min-h-10 rounded-xl border border-line bg-white px-3">
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => {
          const isOn = client === "c1" && attached.includes(m.id);
          const watched = client === "c1" && attachedModules.find((a) => a.moduleId === m.id)?.watched;
          return (
            <li key={m.id}>
              <Panel className="flex h-full flex-col">
                <ModuleVideoPlayer title={m.title} video={m.video} iconSize={36} />
                <h2 className="mt-3 font-semibold">{m.title}</h2>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Pill>{m.mins} min</Pill>
                  <Pill>{m.activity}</Pill>
                  <Pill>{m.intensity}</Pill>
                </div>
                <p className="mt-2 text-sm text-ink-soft">Advisor sign-off {m.signedOff}</p>
                <ModuleVideoCredit video={m.video} />
                <div className="mt-auto pt-3">
                  {isOn ? (
                    <p className="flex min-h-12 items-center gap-1.5 text-sm font-semibold text-good">
                      <CircleCheck size={17} aria-hidden /> In {name.split(" ")[0]}&apos;s passport{watched ? ", watched" : ", not watched yet"}
                    </p>
                  ) : (
                    <Button variant="secondary" className="w-full" onClick={() => client === "c1" && setAttached([...attached, m.id])}>
                      Attach for {name.split(" ")[0]}
                    </Button>
                  )}
                </div>
              </Panel>
            </li>
          );
        })}
      </ul>
    </>
  );
}
