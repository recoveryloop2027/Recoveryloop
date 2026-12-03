// Sample data for the public demo. All people here are invented.
import type { HomeCareItem, MyActivity } from "@/copy/wording";
import type { SpotKey } from "./regions";

export const therapist = {
  id: "t1",
  name: "Maya Okafor",
  firstName: "Maya",
  business: "Edgbaston Sports Massage",
  city: "Birmingham",
  bookingUrl: "https://www.fresha.com",
  specialisms: ["Sports massage", "Deep tissue", "Running injuries recovery"],
  plan: "Founding Member",
  verification: "VERIFIED" as const,
};

export type ClientStatus = "IMPROVING" | "FOLLOW_UP" | "AT_RISK";
export type Trend = "up" | "down" | "flat";

// `gaps`: days between this client's recorded sessions so far (used to learn their rhythm).
export const clients = [
  { id: "c1", name: "Sam Patel", activity: "Running", lastSession: "8 Nov", daysSince: 3, gaps: [21, 21, 21], trend: "up" as Trend, lastCheckIn: "Answered", status: "IMPROVING" as ClientStatus },
  { id: "c2", name: "Hannah Clarke", activity: "Cycling", lastSession: "1 Nov", daysSince: 10, gaps: [14, 16, 13, 15], trend: "flat" as Trend, lastCheckIn: "Not answered", status: "FOLLOW_UP" as ClientStatus },
  { id: "c3", name: "Tom Reilly", activity: "Gym", lastSession: "18 Sep", daysSince: 54, gaps: [28, 30], trend: "down" as Trend, lastCheckIn: "Not answered", status: "AT_RISK" as ClientStatus },
  { id: "c4", name: "Aisha Rahman", activity: "Running", lastSession: "4 Nov", daysSince: 7, gaps: [24], trend: "up" as Trend, lastCheckIn: "Answered", status: "IMPROVING" as ClientStatus },
  { id: "c5", name: "Ben Hughes", activity: "Physical job", lastSession: "21 Oct", daysSince: 21, gaps: [14, 12, 15, 14], trend: "down" as Trend, lastCheckIn: "Answered", status: "FOLLOW_UP" as ClientStatus },
  { id: "c6", name: "Grace Mensah", activity: "Netball", lastSession: "6 Nov", daysSince: 5, gaps: [] as number[], trend: "up" as Trend, lastCheckIn: "Due 9 Nov", status: "IMPROVING" as ClientStatus },
  { id: "c7", name: "Liam O'Connor", activity: "Cycling", lastSession: "12 Sep", daysSince: 60, gaps: [30, 28, 35, 31, 29, 33, 30], trend: "flat" as Trend, lastCheckIn: "Not answered", status: "AT_RISK" as ClientStatus },
];

export const dashboardStats = {
  // "Came back within 6 weeks", counted from sessions recorded in Recover Loop, whatever way
  // the client booked (your website, Treatwell, Fresha, phone or in person).
  rebookingThisMonth: 58,
  rebookingPrev3: 44, // the therapist's own baseline, from their past visit dates before Recovery Loop
  checkInResponse: 67,
  approvedThisWeek: 11,
};

// Sam Patel's passport (the demo client)
export const passportOwner = {
  name: "Sam Patel",
  firstName: "Sam",
  activities: ["Running", "Gym"],
  goals: "Run the Birmingham Half in May without calf tightness.",
  weeklyActivity: "4–5 sessions a week",
  history: "Left calf strain in 2024 (my own note).",
  // Named in the assessment (Patient-Specific Functional Scale), rated 0-10 at the time
  myActivities: [
    { id: "a1", text: "Running more than 10 km", baseline: 4 },
    { id: "a2", text: "Walking downstairs after a long run", baseline: 6 },
  ] as MyActivity[],
  // Full health check from the assessment, renewed on the therapist's schedule
  healthCheck: { done: "6 Sep 2026", due: "Sep 2027", everyMonths: 12 },
};

/** One answer from the client on a follow-up day chosen by the therapist. */
export type FollowUp = {
  day: number; // days after the session
  date: string;
  status: "answered" | "due" | "scheduled";
  comfort?: number; // 0-10
  activity?: number; // 0-10
  advice?: "Yes" | "Partly" | "No"; // did they follow the home care? (overall)
  homeCareDone?: Record<string, "Yes" | "Partly" | "No">; // item by item, by HomeCareItem id
  change?: number; // Global Rating of Change, -3 (much worse) to +3 (much better)
  note?: string;
};

/**
 * A session and everything around it, in the order it happens:
 * the client's words before, the therapist's approved record, the client's
 * words straight after, then the follow-ups on the days the therapist chose.
 */
export type SessionSummary = {
  id: string;
  date: string;
  month: string;
  therapist: string;
  // 1. Before (from the client). `reported` is the client's own body map.
  before: { comfort: number; words: string; hope: string; reported: SpotKey[] };
  // 2. The session (approved by the therapist)
  summary: string;
  did: string[];
  expected: string;
  advice: string; // home care in one line (older records and short views)
  homeCare: HomeCareItem[]; // up to 3 items, each with a suggested time
  followUpDays: number[];
  checkInFocus: string;
  spots: Partial<Record<SpotKey, number>>; // tension 0-3, what the therapist found by hand (palpation)
  // 3. Straight after (from the client)
  after: { rating: number; comfort: number; words: string } | null; // rating 1-5
  // 4. Follow-ups (from the client)
  followUps: FollowUp[];
};

export const sessions: SessionSummary[] = [
  {
    id: "s4",
    date: "8 Nov 2026",
    month: "November 2026",
    therapist: "Maya Okafor",
    before: {
      comfort: 4,
      words: "Left calf has felt tight since Sunday's 16k, worst low down near the ankle. Back of my left thigh is a bit stiff too.",
      hope: "To be able to do my long run next weekend.",
      reported: ["CALF.LEFT", "HAMSTRING.LEFT"],
    },
    summary:
      "We focused on your left calf and the back of your left thigh after your long run. The calf felt tighter than last time, especially low down near the ankle. Your right side felt much looser.",
    did: ["Deep tissue", "Trigger point", "Soft tissue release"],
    expected:
      "Your calf may feel tender for a day or two. It should then start to ease, and feel looser on easy runs within about a week.",
    advice: "Gentle calf stretches twice a day, and an easy 20-minute run before your next long one.",
    homeCare: [
      { id: "h1", text: "Gentle calf stretches, 30 seconds each side", when: "Morning and evening" },
      { id: "h2", text: "An easy 20-minute run", when: "Before your next long run" },
    ],
    followUpDays: [3, 10, 21],
    checkInFocus: "left calf after running",
    spots: { "CALF.LEFT": 3, "HAMSTRING.LEFT": 2, "CALF.RIGHT": 1, "FOOT_ANKLE.LEFT": 1 },
    after: { rating: 5, comfort: 6, words: "Calf felt lighter straight away. A bit tender where Maya worked deepest." },
    followUps: [
      { day: 3, date: "11 Nov", status: "answered", comfort: 8, activity: 8, advice: "Yes", homeCareDone: { h1: "Yes", h2: "Yes" }, change: 2, note: "Easy run felt fine. Stretching morning and evening." },
      { day: 10, date: "18 Nov", status: "due" },
      { day: 21, date: "29 Nov", status: "scheduled" },
    ],
  },
  {
    id: "s3",
    date: "18 Oct 2026",
    month: "October 2026",
    therapist: "Maya Okafor",
    before: {
      comfort: 5,
      words: "Both calves heavy after a hilly week, and my lower back has been stiff from sitting at my desk.",
      hope: "Looser calves and a back that doesn't ache by the afternoon.",
      reported: ["CALF.LEFT", "CALF.RIGHT", "LOWER_BACK.LEFT", "LOWER_BACK.RIGHT"],
    },
    summary: "Work on both calves and your lower back. Your lower back eased off well during the session.",
    did: ["Sports massage", "Myofascial release"],
    expected: "Your lower back should feel freer today. Calves usually settle within two to three days.",
    advice: "Keep up the foam rolling on your calves after runs.",
    homeCare: [{ id: "h1", text: "Foam roll both calves, 1 minute each", when: "After each run or workout" }],
    followUpDays: [3, 10],
    checkInFocus: "calves and lower back",
    spots: { "CALF.LEFT": 2, "CALF.RIGHT": 2, "LOWER_BACK.LEFT": 1, "LOWER_BACK.RIGHT": 2 },
    after: { rating: 4, comfort: 6, words: "Back felt much freer. Calves still a little heavy." },
    followUps: [
      { day: 3, date: "21 Oct", status: "answered", comfort: 7, activity: 8, advice: "Yes", note: "Back is fine at my desk now." },
      { day: 10, date: "28 Oct", status: "answered", comfort: 6, activity: 7, advice: "Partly", note: "Skipped the foam rolling on a busy week and the calves tightened again." },
    ],
  },
  {
    id: "s2",
    date: "27 Sep 2026",
    month: "September 2026",
    therapist: "Maya Okafor",
    before: {
      comfort: 6,
      words: "Feeling good overall. Outer hips and front of thighs a little tight in race week.",
      hope: "Fresh legs for my 10K on Sunday.",
      reported: ["OUTER_HIP.LEFT", "OUTER_HIP.RIGHT", "QUAD.LEFT", "QUAD.RIGHT"],
    },
    summary: "Full lower-body session before your 10K. Some tension in your outer hips and quads.",
    did: ["Sports massage", "Stretching"],
    expected: "Legs should feel light and ready by race day. No soreness expected from a light session like this.",
    advice: "Rest day before the race, light stretching only.",
    homeCare: [{ id: "h1", text: "Rest, with light stretching only", when: "The day before an event" }],
    followUpDays: [3, 10],
    checkInFocus: "hips and thighs after your 10K",
    spots: { "OUTER_HIP.LEFT": 2, "OUTER_HIP.RIGHT": 1, "QUAD.LEFT": 1, "QUAD.RIGHT": 1 },
    after: { rating: 5, comfort: 7, words: "Legs felt light. Ready for Sunday." },
    followUps: [
      { day: 3, date: "30 Sep", status: "answered", comfort: 6, activity: 7, advice: "Yes", note: "Ran the 10K. Legs tired but nothing tight." },
      { day: 10, date: "7 Oct", status: "answered", comfort: 7, activity: 7, advice: "Yes" },
    ],
  },
  {
    id: "s1",
    date: "6 Sep 2026",
    month: "September 2026",
    therapist: "Maya Okafor",
    before: {
      comfort: 4,
      words: "Shoulders and upper back tight from long days at my desk. Left calf has niggled since I started running more.",
      hope: "To understand what's tight and get a plan.",
      reported: ["SHOULDER.LEFT", "SHOULDER.RIGHT", "UPPER_BACK.LEFT", "UPPER_BACK.RIGHT", "CALF.LEFT"],
    },
    summary: "First session. We worked on your shoulders and upper back after desk work, and your left calf.",
    did: ["Sports massage", "Trigger point"],
    expected: "Shoulders may feel a little tender tomorrow, then easier for the rest of the week.",
    advice: "Shoulder rolls during the working day.",
    homeCare: [{ id: "h1", text: "Shoulder rolls, 10 slow circles", when: "During work breaks" }],
    followUpDays: [3, 10],
    checkInFocus: "shoulders and left calf",
    spots: { "UPPER_BACK.LEFT": 1, "UPPER_BACK.RIGHT": 2, "SHOULDER.LEFT": 1, "SHOULDER.RIGHT": 2, "CALF.LEFT": 2 },
    after: { rating: 4, comfort: 5, words: "Shoulders felt looser. Calf about the same." },
    followUps: [
      { day: 3, date: "9 Sep", status: "answered", comfort: 5, activity: 5, advice: "Partly", note: "Forgot the shoulder rolls some days." },
      { day: 10, date: "16 Sep", status: "answered", comfort: 6, activity: 6, advice: "Yes" },
    ],
  },
];
// Check-in scores over time (day 3 and day 10 after each session)
export const checkInSeries = [
  { date: "9 Sep", comfort: 5, activity: 5 },
  { date: "16 Sep", comfort: 6, activity: 6 },
  { date: "30 Sep", comfort: 6, activity: 7 },
  { date: "7 Oct", comfort: 7, activity: 7 },
  { date: "21 Oct", comfort: 7, activity: 8 },
  { date: "28 Oct", comfort: 6, activity: 7 },
  { date: "11 Nov", comfort: 8, activity: 8 },
];

export const nextCheckIn = { date: "18 Nov", label: "Day 10 follow-up" };

// Shown on the therapist's review screen: what the client wrote before today's session
export const todayBefore = {
  comfort: 4,
  words: "Left calf very tight after Sunday's 16k, lowest part near the ankle. Left hamstring a bit stiff.",
  hope: "To be able to do my long run next weekend.",
  reported: ["CALF.LEFT", "HAMSTRING.LEFT"] as SpotKey[],
};

export const shares = [
  { id: "sh1", name: "Dr Lucy Ward", role: "Physio", email: "lucy@example.com", scope: "Summaries and check-ins", created: "2 Nov", expires: "2 Dec", views: 3, status: "active" as const },
  { id: "sh2", name: "Josh Bennett", role: "Personal trainer", email: "josh@example.com", scope: "Summaries only", created: "20 Oct", expires: "27 Oct", views: 1, status: "expired" as const },
];

export const accessLog = [
  { when: "10 Nov, 18:42", who: "Dr Lucy Ward (Physio)", what: "Viewed your passport" },
  { when: "8 Nov, 16:10", who: "Maya Okafor", what: "Added a session summary" },
  { when: "5 Nov, 09:03", who: "Dr Lucy Ward (Physio)", what: "Viewed your passport" },
  { when: "2 Nov, 20:15", who: "You", what: "Shared your passport with Dr Lucy Ward" },
  { when: "21 Oct, 07:55", who: "Josh Bennett (PT)", what: "Viewed your passport" },
];

// AI draft for the session review screen
export const aiDraft = {
  client: "Sam Patel",
  date: "11 Nov 2026",
  transcript:
    "Saw [CLIENT] after a 16k on Sunday. Walking in, slightly favouring the left leg. Left calf very tight, especially the lower medial part near the Achilles, tender with a trigger point there, worked deep tissue and trigger point. Knee-to-wall 8 centimetres on the left, 12 on the right. Left hamstring moderately tight, a bit fibrous, used soft tissue release. Straight leg raise about 65 degrees on the left, 80 on the right. Right calf a bit tight. Told them gentle calf stretches twice a day and an easy run before the next long one.",
  // HOPS findings drafted from the voice note (Observation, Palpation, Special tests)
  observation: ["Limping or guarded movement"],
  observationNote: "Slightly favouring the left leg when walking in.",
  palpation: {
    "CALF.LEFT": ["Tender to touch", "Trigger point"],
    "HAMSTRING.LEFT": ["Knotted or fibrous"],
  } as Partial<Record<SpotKey, string[]>>,
  tests: [
    { id: "ktw", left: "Restricted", right: "Normal", leftValue: "8", rightValue: "12", note: "" },
    { id: "slr", left: "Restricted", right: "Normal", leftValue: "65", rightValue: "80", note: "" },
  ] as {
    id: string;
    left: "Normal" | "Restricted" | "Brought on symptoms" | "Not tested";
    right: "Normal" | "Restricted" | "Brought on symptoms" | "Not tested";
    leftValue?: string;
    rightValue?: string;
    note: string;
  }[],
  spots: { "CALF.LEFT": 3, "HAMSTRING.LEFT": 2, "CALF.RIGHT": 1 } as Partial<Record<SpotKey, number>>,
  techniques: {
    "CALF.LEFT": ["Deep tissue", "Trigger point"],
    "HAMSTRING.LEFT": ["Soft tissue release"],
    "CALF.RIGHT": ["Sports massage"],
  } as Partial<Record<SpotKey, string[]>>,
  observations:
    "L gastrocnemius/soleus high tone, most marked distal medial near Achilles. L hamstring moderate tone. R calf mild tone. Post long run (16k).",
  advice: "Gentle calf stretches twice a day. Easy run before next long run.",
  homeCare: [
    { id: "h1", text: "Gentle calf stretches, 30 seconds each side", when: "Morning and evening" },
    { id: "h2", text: "An easy 20-minute run", when: "Before your next long run" },
  ] as HomeCareItem[],
  clientSummary:
    "We focused on your left calf and the back of your left thigh after your long run. The calf felt tightest low down near the ankle. Your right calf was only a little tight.",
  checkInFocus: "left calf after running",
  uncertain: ["Technique used on the right calf wasn't mentioned. Sports massage is a guess."],
};

// Admin
export const verificationQueue = [
  { id: "v1", name: "Daniel Price", business: "Moseley Massage Studio", city: "Birmingham", submitted: "10 Nov", qualification: "Level 4 Sports Massage (ITEC)", insuranceExpiry: "Mar 2027" },
  { id: "v2", name: "Chloe Evans", business: "Harborne Recovery Rooms", city: "Birmingham", submitted: "9 Nov", qualification: "BTEC Level 5 Sports Therapy", insuranceExpiry: "Jan 2027" },
  { id: "v3", name: "Ravi Singh", business: "Jewellery Quarter Massage", city: "Birmingham", submitted: "7 Nov", qualification: "Level 3 Massage (VTCT)", insuranceExpiry: "Expired Oct 2026" },
];

export const dataRequests = [
  { id: "d1", user: "Client #A41F", type: "Export", received: "10 Nov", due: "10 Dec", status: "Open" },
  { id: "d2", user: "Client #7C02", type: "Delete", received: "6 Nov", due: "13 Nov (grace ends)", status: "In grace period" },
  { id: "d3", user: "Therapist #19B3", type: "Export", received: "28 Oct", due: "27 Nov", status: "Completed" },
];

export const pilotWeeks = [
  { week: "Wk 1", voicePct: 28, consentPct: 52, responsePct: 31, sessions: 34, shares: 2, redFlags: 0 },
  { week: "Wk 2", voicePct: 41, consentPct: 58, responsePct: 38, sessions: 41, shares: 4, redFlags: 1 },
  { week: "Wk 3", voicePct: 55, consentPct: 63, responsePct: 44, sessions: 47, shares: 7, redFlags: 0 },
  { week: "Wk 4", voicePct: 64, consentPct: 66, responsePct: 47, sessions: 52, shares: 9, redFlags: 1 },
];

export const pilotTargets = { voicePct: 60, consentPct: 60, responsePct: 40, rebookUpliftPts: 10 };
export const pilotRebook = { baseline: 41, pilot: 53 };
export const pilotTherapists = [
  { name: "Maya Okafor", sessions: 48, voicePct: 71, avgEdit: 14, approveMins: 1.6, responsePct: 52 },
  { name: "Chloe Evans", sessions: 36, voicePct: 58, avgEdit: 22, approveMins: 2.1, responsePct: 44 },
  { name: "Kwame Asante", sessions: 41, voicePct: 66, avgEdit: 18, approveMins: 1.9, responsePct: 49 },
  { name: "Sophie Turner", sessions: 29, voicePct: 48, avgEdit: 27, approveMins: 2.6, responsePct: 38 },
  { name: "Daniel Price", sessions: 20, voicePct: 60, avgEdit: 19, approveMins: 1.8, responsePct: 41 },
];
