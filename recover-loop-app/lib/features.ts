// Every feature in the Product Feature Specification (17 Nov 2026), with the demo
// screen(s) that show it. Used by the Feature map page (/features) and the release tags.

export type Release = "MVP" | "v1" | "v2" | "Later";
export type Priority = "Must" | "Should" | "Could";

export const releaseLabels: Record<Release, { short: string; long: string }> = {
  MVP: { short: "Pilot", long: "Pilot (Dec 2026 – Mar 2027)" },
  v1: { short: "2027 launch", long: "Public launch (Jul – Dec 2027)" },
  v2: { short: "2028", long: "2028 release" },
  Later: { short: "2029+", long: "2029 and after" },
};

export type Feature = {
  id: string;
  name: string;
  release: Release;
  priority: Priority;
  /** Demo screens that show this feature: [label, href]. */
  views: [string, string][];
  /** Shown when part of the feature arrives in a later release. */
  note?: string;
};

export type FeatureGroup = { id: string; title: string; intro: string; features: Feature[] };

export const featureGroups: FeatureGroup[] = [
  {
    id: "passport",
    title: "Passport core",
    intro: "Connects all six stages. The client holds the record and shares it.",
    features: [
      { id: "PP1", name: "Client-owned Recovery Passport", release: "MVP", priority: "Must", views: [["Passport home", "/client"], ["Recovery story", "/client/history"]] },
      { id: "PP2", name: "Client invite and separate consents", release: "MVP", priority: "Must", views: [["Invite", "/invite"], ["Consent choices", "/consent"]] },
      { id: "PP3", name: "Revocable, time-limited share link with access log", release: "MVP", priority: "Must", views: [["Sharing and access log", "/client/sharing"], ["Share my passport", "/client/sharing/new"]] },
      { id: "PP4", name: "Free reader view for the receiving professional", release: "MVP", priority: "Must", views: [["Shared passport", "/share/demo"], ["Access ended", "/share/ended"]] },
      { id: "PP5", name: "Original-therapist credit on every share and check-in", release: "MVP", priority: "Must", views: [["Check-in", "/checkin/demo"], ["Shared passport", "/share/demo"]] },
      { id: "PP6", name: "Self-start passport (no therapist needed)", release: "v1", priority: "Should", views: [["Start a passport", "/start"]] },
      { id: "PP7", name: "Client export and delete", release: "MVP", priority: "Must", views: [["Privacy, download and delete", "/client/privacy"]] },
      {
        id: "PP8",
        name: "Imports: client lists, past notes from PDF, paper notes by photo",
        release: "MVP",
        priority: "Must",
        views: [["Client list CSV (a)", "/therapist/clients/new"], ["Past notes: PDF and photo (b, c)", "/therapist/clients/import-notes"]],
        note: "(a) pilot; (b) 2028; (c) 2029+",
      },
      { id: "PP9", name: "Passport Connect API and FHIR export", release: "Later", priority: "Could", views: [["Developers", "/developers"]] },
    ],
  },
  {
    id: "assess",
    title: "ASSESS",
    intro: "The client's activity, work, goals and areas of tension are captured once and reused.",
    features: [
      { id: "AS1", name: "Client intake profile", release: "MVP", priority: "Must", views: [["About me", "/client/profile"]] },
      { id: "AS2", name: "Safety screen at intake", release: "MVP", priority: "Must", views: [["Assessment, health check step", "/client/assessment"]] },
      { id: "AS3", name: "Full structured assessment (10 minutes)", release: "v1", priority: "Should", views: [["Assessment", "/client/assessment"]] },
      { id: "AS4", name: "Pre-session passport summary for the therapist", release: "v1", priority: "Should", views: [["Before a first visit", "/therapist/pre-session"]] },
      { id: "AS5", name: "Employer group baseline survey", release: "v1", priority: "Must", views: [["Worker joins and baseline", "/work/demo"]] },
    ],
  },
  {
    id: "personalise",
    title: "PERSONALISE",
    intro: "Check-ins, advice and (later) therapist suggestions fit this client.",
    features: [
      { id: "PE1", name: "Check-in focus from the approved note", release: "MVP", priority: "Must", views: [["Review the AI draft", "/therapist/sessions/demo/review"]] },
      { id: "PE2", name: "Check-in cadence settings", release: "v1", priority: "Could", views: [["Check-in settings", "/therapist/check-ins"], ["Review: follow-up days", "/therapist/sessions/demo/review"]] },
      { id: "PE3", name: "Network directory and passport referral", release: "v2", priority: "Should", views: [["Find a therapist", "/client/find"]] },
      { id: "PE4", name: "Outcome-informed matching (suggestions only)", release: "Later", priority: "Could", views: [["Suggested for you", "/client/find#suggested"]] },
    ],
  },
  {
    id: "treat",
    title: "TREAT",
    intro: "The session is recorded as a structured, approved note.",
    features: [
      { id: "TR1", name: "Voice-note or typed session capture", release: "MVP", priority: "Must", views: [["New session", "/therapist/sessions/new"]] },
      { id: "TR2", name: "AI structured draft (soft-tissue schema)", release: "MVP", priority: "Must", views: [["Review the AI draft", "/therapist/sessions/demo/review"]] },
      { id: "TR3", name: "Therapist approval gate with edit tracking", release: "MVP", priority: "Must", views: [["Review the AI draft", "/therapist/sessions/demo/review"]] },
      { id: "TR4", name: "Two-layer record from one approval", release: "MVP", priority: "Must", views: [["Client detail (private note)", "/therapist/clients/c1"], ["Client's summary", "/client/history"]] },
      { id: "TR5", name: "Body map (12 regions, then 40)", release: "MVP", priority: "Must", views: [["Body-first history", "/client/body"]], note: "Demo uses 18 areas" },
      { id: "TR6", name: "Recovery Passport Schema", release: "MVP", priority: "Must", views: [["Schema and change log", "/admin/schema"]] },
      { id: "TR7", name: "Name redaction before AI", release: "MVP", priority: "Must", views: [["AI safety: redaction", "/admin/ai"]] },
      { id: "TR8", name: "Modality templates", release: "v1", priority: "Could", views: [["Note templates", "/therapist/templates"]] },
      { id: "TR9", name: "Studio team accounts", release: "v2", priority: "Should", views: [["Studio team", "/therapist/team"]] },
      { id: "TR10", name: "Note-quality evaluation harness (internal)", release: "MVP", priority: "Must", views: [["AI safety: test set", "/admin/ai#quality"]] },
    ],
  },
  {
    id: "learn",
    title: "LEARN",
    intro: "The client gets the therapist's own advice, and later short reviewed modules.",
    features: [
      { id: "LE1", name: "Approved home-advice card", release: "MVP", priority: "Must", views: [["Passport home", "/client"]] },
      { id: "LE2", name: "Plain-English term explainer", release: "v1", priority: "Could", views: [["What these words mean", "/client/terms"]] },
      { id: "LE3", name: "Therapist-attached short modules", release: "v2", priority: "Should", views: [["Client: from your therapist", "/client/learn"], ["Therapist: module library", "/therapist/modules"]] },
      { id: "LE4", name: "Occupation-specific series for employers", release: "v2", priority: "Could", views: [["Employer series", "/employer/series"]] },
      { id: "LE5", name: "Premium content library", release: "Later", priority: "Could", views: [["Free and Premium", "/client/plus"]] },
      { id: "LE6", name: "Premium body report with matched stretches", release: "Later", priority: "Could", views: [["My body report", "/client/report"]] },
      { id: "LE7", name: "Premium assistant that answers from the client's history", release: "Later", priority: "Could", views: [["Ask about my history", "/client/ask"]] },
    ],
  },
  {
    id: "track",
    title: "TRACK",
    intro: "Short check-ins between sessions record how the client feels.",
    features: [
      { id: "TK1", name: "Check-ins built from the approved findings", release: "MVP", priority: "Must", views: [["Check-in", "/checkin/demo"]] },
      { id: "TK2", name: "Red-flag rules and signposting (fixed, not AI)", release: "MVP", priority: "Must", views: [["Check-in (answer Yes)", "/checkin/demo"]] },
      { id: "TK3", name: "Progress trends in the passport", release: "MVP", priority: "Must", views: [["Progress", "/client/progress"]] },
      { id: "TK4", name: "SMS and WhatsApp delivery", release: "v1", priority: "Should", views: [["How we reach you", "/client/notifications"]] },
      { id: "TK5", name: "Client self check-in between sessions", release: "Later", priority: "Could", views: [["Log how you feel", "/client/log"]] },
      { id: "TK6", name: "Activity and wearable sync", release: "Later", priority: "Could", views: [["Activity sync", "/client/log#activity"]] },
    ],
  },
  {
    id: "improve",
    title: "IMPROVE",
    intro: "Results go back to the therapist, who re-books and adjusts.",
    features: [
      { id: "IM1", name: "Therapist retention dashboard", release: "MVP", priority: "Must", views: [["Clients dashboard", "/therapist"]] },
      { id: "IM2", name: "One-tap rebooking message", release: "MVP", priority: "Must", views: [["Send a rebooking message", "/therapist/clients/c3/rebook"]] },
      { id: "IM3", name: "Rebooking uplift against the therapist's own baseline", release: "MVP", priority: "Must", views: [["Dashboard figures", "/therapist"], ["Evidence report", "/therapist/evidence"]] },
      { id: "IM4", name: "Outcome Evidence Report for the therapist", release: "v1", priority: "Should", views: [["Evidence report", "/therapist/evidence"]] },
      { id: "IM5", name: "Co-care notes from receiving professionals", release: "v1", priority: "Should", views: [["Physio adds a note", "/share/demo/note"], ["Client: care team", "/client/care-team"], ["Therapist: co-care notes", "/therapist/co-care"]] },
      { id: "IM6", name: "Referral credit for the originating therapist", release: "v2", priority: "Should", views: [["Referral credit", "/therapist/referrals"]] },
      { id: "IM8", name: "Premium client behaviour report (check-ins, home care, care elsewhere)", release: "v1", priority: "Should", views: [["Client report", "/therapist/clients/c1/report"]] },
      { id: "IM9", name: "Premium client feedback summary and reasons for stopping", release: "v1", priority: "Should", views: [["Client feedback", "/therapist/feedback"]] },
      { id: "IM7", name: "Anonymised outcome insights", release: "Later", priority: "Could", views: [["Outcome insights", "/admin/insights"]] },
    ],
  },
  {
    id: "employer",
    title: "Employer",
    intro: "Group programmes for physically demanding workforces. Employers only ever see group figures.",
    features: [
      { id: "EM1", name: "Employer enrolment codes and worker-owned passports", release: "v1", priority: "Must", views: [["Enrol workers", "/employer/enrol"], ["Worker joins", "/work/demo"]] },
      { id: "EM2", name: "Group report (minimum group of 20)", release: "v1", priority: "Must", views: [["Week 6 report", "/employer/report"]] },
      { id: "EM3", name: "Employer dashboard", release: "v2", priority: "Should", views: [["Employer dashboard", "/employer"]] },
      { id: "EM4", name: "On-site day roster", release: "v2", priority: "Could", views: [["On-site days", "/employer/roster"]] },
    ],
  },
  {
    id: "foundations",
    title: "Foundations",
    intro: "Accounts, verification, billing, admin, security and metrics.",
    features: [
      { id: "FD1", name: "Therapist onboarding and verification", release: "MVP", priority: "Must", views: [["Sign-up", "/therapist/onboarding"], ["Verification queue", "/admin/verification"]] },
      { id: "FD2", name: "Therapist billing", release: "MVP", priority: "Must", views: [["Plan and billing", "/therapist/settings"], ["Revenue and funnel", "/admin/growth"]] },
      { id: "FD3", name: "Data processing agreement and therapist duties", release: "MVP", priority: "Must", views: [["Sign-up, agreement step", "/therapist/onboarding"]] },
      { id: "FD4", name: "Admin console", release: "MVP", priority: "Must", views: [["Overview", "/admin"], ["Data requests", "/admin/data-requests"], ["Security and access", "/admin/security"]] },
      { id: "FD5", name: "Product metrics and pilot analytics", release: "MVP", priority: "Must", views: [["Pilot metrics", "/admin/metrics"]] },
      { id: "FD6", name: "Security baseline", release: "MVP", priority: "Must", views: [["Security and access", "/admin/security"]] },
      { id: "FD7", name: "Viewer-to-member path and invite tracking", release: "v1", priority: "Should", views: [["Offer on the shared passport", "/share/demo"], ["Funnel", "/admin/growth"]] },
    ],
  },
];

export const allFeatures = featureGroups.flatMap((g) => g.features);
