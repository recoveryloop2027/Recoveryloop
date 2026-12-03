import type { Metadata } from "next";
import Link from "next/link";
import { PublicFrame } from "@/components/public-frame";

// Internal page: not linked from the public site and hidden from search engines.
export const metadata: Metadata = { title: "All screens", robots: { index: false, follow: false } };

const groups = [
  {
    title: "Public (no login)",
    items: [
      ["Landing page", "/"],
      ["Sign in", "/sign-in"],
      ["Client invite", "/invite"],
      ["Consent choices", "/consent"],
      ["Check-in form (answer Yes to a safety question to see the alert)", "/checkin/demo"],
      ["Shared passport, as a physio sees it", "/share/demo"],
      ["Shared link that has ended", "/share/ended"],
    ],
  },
  {
    title: "Therapist",
    items: [
      ["Sign-up and document upload", "/therapist/onboarding"],
      ["Dashboard: clients and status", "/therapist"],
      ["Client detail (Sam)", "/therapist/clients/c1"],
      ["Send a rebooking message", "/therapist/clients/c3/rebook"],
      ["Add a client or import a CSV", "/therapist/clients/new"],
      ["New session: voice or typed note", "/therapist/sessions/new"],
      ["Check and approve the AI draft (3D body map)", "/therapist/sessions/demo/review"],
      ["Settings, plan and billing", "/therapist/settings"],
    ],
  },
  {
    title: "Client (Recovery Passport)",
    items: [
      ["Passport home", "/client"],
      ["Body map history (3D)", "/client/body"],
      ["Progress chart", "/client/progress"],
      ["About me", "/client/profile"],
      ["Sharing and access log", "/client/sharing"],
      ["Share my passport", "/client/sharing/new"],
      ["Privacy, download and delete", "/client/privacy"],
    ],
  },
  {
    title: "Admin",
    items: [
      ["Overview and system health", "/admin"],
      ["Therapist verification", "/admin/verification"],
      ["Data requests and audit trail", "/admin/data-requests"],
      ["Key metrics", "/admin/metrics"],
      ["AI safety: redaction and test set", "/admin/ai"],
      ["Data schema and change log", "/admin/schema"],
      ["Security and access", "/admin/security"],
    ],
  },
  {
    title: "Next release previews",
    items: [
      ["Self-start passport", "/start"],
      ["Client: how we reach you (text, WhatsApp)", "/client/notifications"],
      ["Client: care team and co-care notes", "/client/care-team"],
      ["Client: what these words mean", "/client/terms"],
      ["Physio adds a co-care note", "/share/demo/note"],
      ["Therapist: before a first visit", "/therapist/pre-session"],
      ["Therapist: check-in settings", "/therapist/check-ins"],
      ["Therapist: note templates", "/therapist/templates"],
      ["Therapist: evidence report", "/therapist/evidence"],
      ["Therapist: co-care notes", "/therapist/co-care"],
      ["Employer: invite workers", "/employer/enrol"],
      ["Worker joins and baseline survey", "/work/demo"],
      ["Employer: group report", "/employer/report"],
      ["Admin: revenue and funnel", "/admin/growth"],
    ],
  },
  {
    title: "Planned release previews",
    items: [
      ["Client: find a therapist", "/client/find"],
      ["Client: videos from your therapist", "/client/learn"],
      ["Therapist: module library", "/therapist/modules"],
      ["Therapist: referral credit", "/therapist/referrals"],
      ["Therapist: studio team", "/therapist/team"],
      ["Therapist: import past notes", "/therapist/clients/import-notes"],
      ["Employer dashboard", "/employer"],
      ["Employer: on-site days", "/employer/roster"],
      ["Employer: video series", "/employer/series"],
    ],
  },
  {
    title: "Future previews",
    items: [
      ["Client: Premium", "/client/plus"],
      ["Client: log how you feel and activity sync", "/client/log"],
      ["Admin: outcome insights", "/admin/insights"],
      ["Passport Connect for developers", "/developers"],
    ],
  },
];

export default function Screens() {
  const offsets = groups.map((_, i) => groups.slice(0, i).reduce((a, g) => a + g.items.length, 0));
  return (
    <PublicFrame width="max-w-3xl">
      <h1 className="mt-2 text-[30px] font-semibold">All screens</h1>
      <p className="mt-1 text-ink-soft">Internal list of every screen. Sample data only: nothing is saved and no emails are sent.</p>
      <Link href="/features" className="mt-2 mb-8 inline-flex min-h-11 items-center font-semibold text-tape">
        Feature map: all 57 features in the specification
      </Link>
      <div className="flex flex-col gap-8">
        {groups.map((g, gi) => (
          <section key={g.title}>
            <h2 className="mb-3 text-lg font-semibold">{g.title}</h2>
            <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
              {g.items.map(([label, href], i) => {
                const n = offsets[gi] + i + 1;
                return (
                  <li key={href}>
                    <Link href={href} className="flex items-center gap-4 px-4 py-3.5 hover:bg-tape-wash/50">
                      <span className="w-6 text-sm text-ink-soft tabular-nums">{n}</span>
                      <span className="flex-1 font-medium">{label}</span>
                      <span className="text-sm text-ink-soft">{href}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </PublicFrame>
  );
}
