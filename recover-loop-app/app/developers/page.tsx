import type { Metadata } from "next";
import { KeyRound, Plug, ScrollText } from "lucide-react";
import { PublicFrame } from "@/components/public-frame";
import { SpecNote } from "@/components/release";
import { Panel, SectionTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Passport Connect for developers", robots: { index: false, follow: false } };

const example = `POST /v1/passports/{passport_id}/sessions
Authorization: Bearer <partner key>
Recovery-Consent: <client consent token>

{
  "schema": "rps-1.0",
  "date": "2029-03-14",
  "regions": [{ "region": "CALF", "side": "LEFT", "tension": 2 }],
  "techniques": ["Sports massage"],
  "client_summary": "We worked on your left calf…",
  "source": { "software": "PartnerApp", "therapist_id": "t_81c2" }
}`;

export default function Developers() {
  return (
    <PublicFrame width="max-w-3xl">
      <h1 className="mt-2 text-[30px] leading-tight font-semibold">Passport Connect</h1>
      <p className="mt-2 mb-5 text-ink-soft">
        Let your practice software add a &ldquo;Send to Recovery Passport&rdquo; or &ldquo;Open Recovery Passport&rdquo; button, and export records in FHIR R4.
      </p>
      <SpecNote ids="PP9" release="Later">Beta in 2029 with one software partner.</SpecNote>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          [Plug, "Open and versioned", "Built on the published Recovery Passport Schema, with a change log."],
          [KeyRound, "Client consent first", "Every write needs the client's consent token. No token, no write."],
          [ScrollText, "FHIR R4 export", "So health systems can read a passport later."],
        ].map(([Icon, title, body]) => {
          const I = Icon as typeof Plug;
          return (
            <Panel key={title as string}>
              <I size={22} className="text-tape" aria-hidden />
              <p className="mt-2 font-semibold">{title as string}</p>
              <p className="mt-1 text-sm text-ink-soft">{body as string}</p>
            </Panel>
          );
        })}
      </div>

      <SectionTitle>Example: send a session</SectionTitle>
      <pre className="overflow-x-auto rounded-2xl bg-ink p-4 text-[13px] leading-relaxed text-white">
        <code>{example}</code>
      </pre>
      <p className="mt-4 text-sm text-ink-soft">Partners sign a data agreement before getting a key. The DPIA is updated before launch.</p>
    </PublicFrame>
  );
}
