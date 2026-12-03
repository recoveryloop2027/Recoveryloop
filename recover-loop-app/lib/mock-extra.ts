// Sample data for the preview screens of features after the pilot (2027 launch, 2028, 2029+).
// All people, companies and figures are invented.

// LE2 Plain-English term explainer (wording to be reviewed by the clinical advisor)
export const terms = [
  { term: "Trigger point", text: "A small, tight spot in a muscle that can feel tender when pressed. Your therapist holds gentle pressure on it until it eases." },
  { term: "Deep tissue", text: "Slower, firmer massage that works on the deeper layers of muscle. It can feel tender for a day or two afterwards." },
  { term: "Myofascial release", text: "Slow, sustained stretching of the thin layer that wraps your muscles (the fascia), to help it move more freely." },
  { term: "Soft tissue release", text: "Your therapist presses on a muscle while you move the joint, so the muscle is stretched in a targeted way." },
  { term: "Sports massage", text: "Massage aimed at people who train or do physical work. It mixes different techniques depending on what feels tight." },
  { term: "Tension", text: "How tight an area feels to your therapist's hands, from none to high. It is not a measure of injury." },
  { term: "Comfort", text: "Your own rating of how an area feels, from 0 (very uncomfortable) to 10 (completely comfortable)." },
  { term: "Foam rolling", text: "Rolling a muscle over a firm foam tube to loosen it. Gentle pressure is enough." },
  { term: "Mobility", text: "How freely you can move a joint through its normal range." },
];

/*
  A real video, shown with its credit and licence wherever it plays.
  - "file": an openly licensed file we may host or hotlink (for example Wikimedia Commons).
  - "youtube": played in YouTube's own embedded player (privacy-enhanced mode, no cookies
    until the viewer presses play). Nothing is copied or re-hosted. The video stays the
    channel's under YouTube's standard licence. For now these come from NHS channels;
    before launch, replace them with our own videos or get written permission.
*/
type VideoCredit = { sourceTitle: string; author: string; sourceUrl: string; licence: string; licenceNote: string };
export type ModuleVideo =
  | ({ kind: "file"; src: string; /** seconds: the part of the source that shows this module */ start: number; end: number } & VideoCredit)
  | ({ kind: "youtube"; id: string } & VideoCredit);

const nhsYouTube = (id: string, sourceTitle: string, author = "NHS inform"): ModuleVideo => ({
  kind: "youtube",
  id,
  sourceTitle,
  author,
  sourceUrl: `https://www.youtube.com/watch?v=${id}`,
  licence: "Standard YouTube Licence, shown in YouTube's player",
  licenceNote: "Not an endorsement of Recover Loop.",
});

// LE3 Therapist-attached modules (starter library, advisor sign-off dates are examples)
export const modules: {
  id: string;
  title: string;
  mins: number;
  area: string;
  activity: string;
  intensity: string;
  signedOff: string;
  video?: ModuleVideo;
}[] = [
  {
    id: "m7",
    title: "Effleurage on the lower back",
    mins: 1,
    area: "Lower back",
    activity: "Any",
    intensity: "Gentle",
    signedOff: "16 Feb 2028",
    video: {
      // Public domain: a work of the Philippine Government (TESDA), hosted on Wikimedia Commons.
      kind: "file",
      src: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Massage_Therapy_Swedish_%28Basic_Stroke-_Effleurage%29_%28TESDA%29.webm",
      start: 12,
      end: 84,
      sourceTitle: "Massage Therapy Swedish (Basic Stroke: Effleurage)",
      author: "TESDA Online Program",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Massage_Therapy_Swedish_(Basic_Stroke-_Effleurage)_(TESDA).webm",
      licence: "Public domain",
      licenceNote: "Work of the Government of the Philippines (Republic Act No. 8293, s. 176). Not an endorsement of Recover Loop.",
    },
  },
  { id: "m1", title: "Upper calf stretch", mins: 1, area: "Calf", activity: "Running", intensity: "Gentle", signedOff: "2 Feb 2028", video: nhsYouTube("DcnlrEs986s", "Calf Muscle Stretch (gastrocnemius)") },
  { id: "m8", title: "Lower calf stretch", mins: 1, area: "Calf", activity: "Running", intensity: "Gentle", signedOff: "2 Feb 2028", video: nhsYouTube("Ms7hJlBN3gA", "Calf Muscle Stretch (soleus)") },
  { id: "m2", title: "Standing hamstring stretch", mins: 1, area: "Hamstring", activity: "Running", intensity: "Gentle", signedOff: "2 Feb 2028", video: nhsYouTube("29jVlG6w4IU", "Standing hamstring stretch") },
  { id: "m3", title: "Wide shoulder stretch for desk days", mins: 1, area: "Shoulder", activity: "Desk work", intensity: "Gentle", signedOff: "9 Feb 2028", video: nhsYouTube("rnF0Nw5ZbY4", "Wide shoulder stretch") },
  { id: "m4", title: "Buttock and outer hip stretch", mins: 2, area: "Outer hip", activity: "Cycling", intensity: "Gentle", signedOff: "9 Feb 2028", video: nhsYouTube("JR1rtQ-PF38", "Piriformis stretch", "Royal Free London NHS Foundation Trust") },
  { id: "m5", title: "Knee rolls for a stiff lower back", mins: 1, area: "Lower back", activity: "Physical job", intensity: "Gentle", signedOff: "16 Feb 2028", video: nhsYouTube("QxsmVexWs_4", "Knee rolls") },
  { id: "m6", title: "Sole of the foot stretch", mins: 1, area: "Foot and ankle", activity: "On your feet all day", intensity: "Gentle", signedOff: "16 Feb 2028", video: nhsYouTube("ex82U6NvBZM", "Plantar Fascia Wall Stretch", "NHS Ayrshire & Arran") },
];
export const attachedModules = [
  { moduleId: "m8", attachedBy: "Maya Okafor", date: "8 Nov 2026", watched: true, note: "Your calf was tightest low down near the ankle. This one reaches that part." },
  { moduleId: "m2", attachedBy: "Maya Okafor", date: "8 Nov 2026", watched: false, note: "For the back of your left thigh, after easy runs." },
  { moduleId: "m7", attachedBy: "Maya Okafor", date: "15 Nov 2026", watched: false, note: "This is the long, gliding stroke I used on your lower back to warm the muscles before deeper work." },
];

// LE4 Occupation series
export const occupationSeries = [
  { title: "Construction: lifting and kneeling", modules: 6, uptake: 34 },
  { title: "Care work: moving and handling", modules: 5, uptake: 0 },
  { title: "Driving: long hours seated", modules: 4, uptake: 0 },
  { title: "Warehouse: on your feet all shift", modules: 5, uptake: 41 },
];

// PE3 / PE4 directory and suggestions (Leeds, after a move)
export const directory = [
  { name: "Priya Shah", business: "Headingley Sports Massage", town: "Leeds", distance: "0.8 miles", specialisms: ["Sports massage", "Running"], level: "Level 5 Sports Therapy" },
  { name: "Callum Wright", business: "Chapel Allerton Soft Tissue", town: "Leeds", distance: "1.6 miles", specialisms: ["Deep tissue", "Cycling"], level: "Level 4 Sports Massage" },
  { name: "Ellie Morgan", business: "Kirkstall Recovery Studio", town: "Leeds", distance: "2.1 miles", specialisms: ["Myofascial release", "Physical jobs"], level: "Level 4 Sports Massage" },
  { name: "Tunde Adebayo", business: "City Centre Massage Rooms", town: "Leeds", distance: "2.9 miles", specialisms: ["Sports massage", "Gym"], level: "Level 3 Massage" },
];
export const suggestions = [
  { name: "Priya Shah", why: "Works with many runners who have calf tension. Her clients answer most check-ins and usually report better comfort by week 8." },
  { name: "Callum Wright", why: "Often works on calves and hamstrings, and offers early-morning sessions near you." },
  { name: "Ellie Morgan", why: "Uses myofascial release, which your past sessions included." },
];

// IM5 Co-care notes
export const coCareNotes = [
  {
    id: "cc1",
    author: "Dr Lucy Ward",
    role: "Physio",
    date: "12 Nov 2026",
    text: "Saw Sam for a running assessment. Calf strength on the left is a little lower than the right. I've given a calf-raise programme, 3 times a week. Happy for massage to continue as planned.",
    sharedWithTherapist: true,
  },
  {
    id: "cc2",
    author: "Josh Bennett",
    role: "Personal trainer",
    date: "24 Oct 2026",
    text: "Reduced the running volume this week and swapped one run for a bike session.",
    sharedWithTherapist: false,
  },
];

// IM4 Evidence report
export const evidence = {
  period: "July – September 2027",
  activePassports: 64,
  responsePct: 58,
  // Comfort up by 2 or more points (the smallest change people notice) at 8 weeks
  betterAt8WeeksPct: 71,
  betterAt8WeeksClients: 38,
  clientsWith8Weeks: 54,
  // Came back within 6 weeks, from sessions recorded in Recover Loop (any booking channel)
  rebookPct: 57,
  rebookClients: 61,
  baselinePct: 44,
  bookAgainTaps: 23, // taps on the Book again link: interest, not bookings
  shares: 12,
  coCare: 5,
  monthly: [
    { date: "Jul", comfort: 6.1, activity: 6.4 },
    { date: "Aug", comfort: 6.6, activity: 6.9 },
    { date: "Sep", comfort: 7.0, activity: 7.2 },
  ],
};

// IM6 Referral credit
export const referrals = [
  { client: "Sam P.", to: "Priya Shah, Leeds", date: "14 Mar 2028", status: "Credited", credit: "1 free month of Premium" },
  { client: "Grace M.", to: "Callum Wright, Leeds", date: "2 Apr 2028", status: "Waiting for first approved session", credit: "Pending" },
  { client: "Ben H.", to: "Kwame Asante, Wolverhampton", date: "20 Apr 2028", status: "Credited", credit: "1 free month of Premium" },
];

// TR9 Studio team
export const team = [
  { name: "Maya Okafor", role: "Owner", clients: 64, rebookPct: 57, responsePct: 58 },
  { name: "Daniel Price", role: "Therapist", clients: 41, rebookPct: 49, responsePct: 51 },
  { name: "Chloe Evans", role: "Therapist", clients: 37, rebookPct: 52, responsePct: 47 },
];

// TR8 Modality templates
export const templates = [
  { id: "sports", name: "Sports massage", techniques: ["Effleurage", "Petrissage", "Trigger point", "Soft tissue release", "Stretching"], reviewed: "4 Jun 2027" },
  { id: "deep", name: "Deep tissue", techniques: ["Deep stripping", "Cross-fibre friction", "Trigger point", "Sustained pressure"], reviewed: "4 Jun 2027" },
  { id: "mfr", name: "Myofascial release", techniques: ["Skin rolling", "Sustained hold", "Cross-hand release", "Fascial glide"], reviewed: "11 Jun 2027" },
  { id: "relax", name: "Relaxation massage", techniques: ["Effleurage", "Gentle petrissage", "Rocking", "Light stretching"], reviewed: "11 Jun 2027" },
  { id: "chair", name: "Seated (chair) workplace massage", techniques: ["Compression", "Petrissage", "Shoulder and neck release", "Forearm work"], reviewed: "18 Jun 2027" },
];

// Employer (EM1–EM4, AS5)
export const employer = {
  name: "Midlands Build Ltd",
  site: "Digbeth site",
  code: "MBUILD-27",
  programme: "12-week Workforce Recovery Pilot",
  start: "13 Sep 2027",
  week: 6,
  workers: 180,
  joined: 74,
  baselineAnswered: 52,
  onsiteDays: 3,
  attendance: 61,
  satisfaction: 4.5,
  areas: [
    { area: "Lower back", pct: 58 },
    { area: "Shoulders", pct: 44 },
    { area: "Knees", pct: 31 },
    { area: "Neck", pct: 27 },
    { area: "Wrists and forearms", pct: 19 },
  ],
  comfort: { baseline: 5.2, week6: 6.3 },
  weekly: [
    { week: "Wk 1", joined: 31 },
    { week: "Wk 2", joined: 48 },
    { week: "Wk 3", joined: 59 },
    { week: "Wk 4", joined: 66 },
    { week: "Wk 5", joined: 71 },
    { week: "Wk 6", joined: 74 },
  ],
};
export const onsiteDays = [
  { date: "Tue 7 Oct 2027", place: "Digbeth site welfare cabin", therapists: ["Maya Okafor", "Daniel Price"], slots: 24, booked: 22 },
  { date: "Tue 4 Nov 2027", place: "Digbeth site welfare cabin", therapists: ["Maya Okafor", "Chloe Evans"], slots: 24, booked: 17 },
  { date: "Tue 2 Dec 2027", place: "Digbeth site welfare cabin", therapists: ["Daniel Price", "Kwame Asante"], slots: 24, booked: 6 },
];
export const invoices = [
  { id: "INV-0031", date: "13 Sep 2027", item: "Workforce Recovery Pilot, 12 weeks", amount: "£3,000", status: "Paid" },
];

// Admin: TR6 schema, TR7 redaction, TR10 quality, FD6 security, IM7 insights, FD7 funnel
export const schemaFields = [
  { field: "region", type: "enum (18 areas)", example: "CALF" },
  { field: "side", type: "LEFT | RIGHT | BOTH | CENTRE", example: "LEFT" },
  { field: "tension", type: "0–3", example: "3" },
  { field: "techniques", type: "list (from template)", example: "Deep tissue, Trigger point" },
  { field: "pressure", type: "light | moderate | firm", example: "firm" },
  { field: "tissue_response", type: "text (private)", example: "Eased after 4 minutes" },
  { field: "client_goal", type: "text", example: "Half marathon in May" },
  { field: "safety_flags", type: "list (fixed rules)", example: "none" },
  { field: "comfort_self_rating", type: "0–10", example: "4" },
  { field: "source", type: "therapist | client | import | co-care", example: "therapist" },
];
export const schemaChanges = [
  { version: "v0.1", date: "Dec 2026", change: "Internal draft for the pilot: 18 areas, tension 0–3, techniques, advice, client summary." },
  { version: "v0.2", date: "Jun 2027", change: "Added modality template ID and check-in focus. Imports use the same fields." },
  { version: "v1.0", date: "2028", change: "Published specification with change log. No client data in the published version." },
];
export const redactionSample = {
  before: "Saw Sam Patel (07700 900123) after a 16k on Sunday. Left calf very tight. Told Sam to email maya@edgbastonsm.co.uk if it gets worse.",
  after: "Saw [CLIENT] ([PHONE]) after a 16k on Sunday. Left calf very tight. Told [CLIENT] to email [EMAIL] if it gets worse.",
};
export const aiRequests = [
  { when: "11 Nov, 16:02", type: "Draft note", model: "Drafting model", prompt: "draft-v7", tokens: 1840, redacted: 3 },
  { when: "11 Nov, 15:21", type: "Check-in text", model: "Small model", prompt: "checkin-v4", tokens: 420, redacted: 1 },
  { when: "11 Nov, 14:48", type: "Draft note", model: "Drafting model", prompt: "draft-v7", tokens: 2015, redacted: 2 },
];
export const qualityRuns = [
  { date: "10 Nov 2026", prompt: "draft-v7", notes: 120, invented: 0, diagnostic: 0, schemaErrors: 0, avgEdit: 14, result: "Pass" },
  { date: "3 Nov 2026", prompt: "draft-v6", notes: 112, invented: 1, diagnostic: 0, schemaErrors: 2, avgEdit: 19, result: "Blocked" },
  { date: "27 Oct 2026", prompt: "draft-v5", notes: 104, invented: 0, diagnostic: 1, schemaErrors: 0, avgEdit: 21, result: "Blocked" },
];
export const securityChecks = [
  { item: "HTTPS everywhere, encryption at rest", status: "Done", when: "Dec 2026" },
  { item: "UK/EU hosting for all data", status: "Done", when: "Dec 2026" },
  { item: "MFA on admin accounts", status: "Done", when: "Dec 2026" },
  { item: "Role and ownership checks on every route (tested)", status: "Done", when: "Jan 2027" },
  { item: "DPIA completed", status: "Done", when: "Jan 2027" },
  { item: "Cyber Essentials certificate", status: "Before real client data", when: "Feb 2027" },
  { item: "Scoped penetration test, high findings fixed", status: "Before public launch", when: "Jun 2027" },
  { item: "Cyber Essentials Plus", status: "Planned", when: "2028" },
];
export const supportGrants = [
  { who: "Founder (support)", granted: "Maya Okafor", scope: "Client list only, no notes", until: "12 Nov, 18:00", status: "Active" },
  { who: "Founder (support)", granted: "Client #A41F", scope: "Passport, read-only", until: "8 Nov, 12:00", status: "Ended" },
];
export const auditLog = [
  { when: "11 Nov, 10:12", who: "Founder", what: "Verified therapist Daniel Price" },
  { when: "11 Nov, 09:40", who: "Founder", what: "Opened support access for Maya Okafor (client list only)" },
  { when: "10 Nov, 17:05", who: "System", what: "Paused invites for Ravi Singh: insurance expired" },
  { when: "10 Nov, 11:30", who: "Founder", what: "Completed export request d3" },
];
export const insights = [
  { group: "Runners", people: 212, better: 68, response: 61 },
  { group: "Gym", people: 148, better: 63, response: 55 },
  { group: "Cyclists", people: 96, better: 66, response: 58 },
  { group: "Physical jobs", people: 131, better: 59, response: 47 },
  { group: "Netball", people: 14, better: null, response: null },
];
export const funnel = [
  { step: "Passports shared", value: 410 },
  { step: "Shares opened by a professional", value: 352 },
  { step: "Saw the offer", value: 298 },
  { step: "Started a free trial", value: 41 },
  { step: "Became paying therapists", value: 17 },
];
export const revenue = { mrr: "£3,312", payingTherapists: 138, churnPct: 2.1, foundingMembers: 25 };
