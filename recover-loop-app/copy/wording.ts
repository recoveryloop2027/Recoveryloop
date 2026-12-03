/*
  ALL user-facing legal and health wording lives here so the clinical advisor
  and GDPR adviser can review it in one place.
  Rules: wellness language only. Say "comfort", "tension", "recovery", "how it feels".
  Never say "pain score", "diagnosis", "treatment plan", "condition" or "patient".
  Items marked PLACEHOLDER must be replaced with approved wording before the pilot.
*/

export const consents = [
  {
    type: "DATA_PROCESSING",
    title: "Keep my recovery record",
    body: "Recovery Loop stores the session summaries your therapist writes, and anything you add, so you can see your recovery over time. You can download or delete it at any time.",
    when: "now",
  },
  {
    type: "AI_PROCESSING",
    title: "Let AI help write my session notes",
    body: "Your therapist can record a short voice note after your session. AI turns it into a draft, with your name removed first. Your therapist always checks and approves it. If you say no, your therapist will type notes instead.",
    when: "now",
  },
  {
    type: "CHECK_INS",
    title: "Send me check-ins after sessions",
    body: "Two short messages, 3 days and 10 days after a session, asking how things feel. Each takes under a minute.",
    when: "now",
  },
  {
    type: "SHARING",
    title: "Share my passport when I choose",
    body: "We'll ask the first time you share your passport with someone, such as a physio or coach.",
    when: "later",
  },
] as const;

export const consentVersion = "v0.1-draft";

/*
  --- Safety check (red flags) ---
  DRAFT for the clinical advisor. Fixed rules and fixed wording: never written or changed by AI.
  Basis for the questions (to be confirmed by the advisor):
  - Chest pain or sudden breathlessness: NHS "call 999" symptoms.
  - One-sided calf pain, swelling, warmth or redness: NHS DVT symptoms (NICE NG158).
  - Saddle numbness, bladder or bowel change: cauda equina red flags (NHS; GIRFT 2023 national pathway).
  - New weakness, numbness or tingling, night pain, fever or feeling unwell, a fall or new injury:
    red flags for musculoskeletal and low back pain (NICE NG59; international red-flag consensus).
  - Pregnancy: not a red flag. It changes how massage is given (positioning, areas avoided).
  One time frame for every question, shown once in the heading. The questions themselves never
  carry their own time frame, so they can't contradict it.
  level "red"   = emergency: full-screen call screen straight away, massage not advised.
  level "amber" = pause suggestions and get checked by a GP or NHS 111.
  level "info"  = tell the therapist so they can adapt the massage. Does not pause anything.

  Two sets, to keep the burden low (long repeated checklists get answered without reading):
  - "before": before each session. Contraindications for massage, plus "has your health changed?".
    The full health check in the assessment is renewed every 12 or 24 months (therapist's choice),
    or sooner if the client says their health or medicines have changed.
  - "followUp": in follow-ups. The urgent red flags, night discomfort after the session, and one
    catch-all question.
*/
export type SafetyLevel = "red" | "amber" | "info";
export type SafetyContext = "before" | "followUp";
export type SafetyQuestion = {
  id: string;
  level: SafetyLevel;
  text: string;
  advice: string;
  emergency?: { title: string; text: string; calls: { number: "999" | "111"; label: string }[] };
  /** Only asked when the client's profile says to ask about pregnancy. */
  pregnancyOnly?: boolean;
  asked: SafetyContext[];
};

export const safetyTimeFrame = {
  heading: "Since your last session…",
  firstVisit: "First visit? Think about the last 7 days.",
};

export const safetyQuestions: SafetyQuestion[] = [
  {
    id: "chest",
    level: "red",
    text: "Have you had chest pain or sudden shortness of breath?",
    advice: "Please call 999 now. Do not have a massage.",
    asked: ["before", "followUp"],
    emergency: {
      title: "Call 999 now",
      text: "Chest pain or sudden breathlessness can be serious. Do not have a massage. Call 999 straight away.",
      calls: [{ number: "999", label: "Call 999" }],
    },
  },
  {
    id: "calf",
    level: "red",
    text: "Have you had pain, swelling, warmth or redness in one calf or leg?",
    advice: "This could be a blood clot in the leg (DVT). Do not massage the area. Call NHS 111 today, or 999 if you are also short of breath.",
    asked: ["before", "followUp"],
    emergency: {
      title: "Get medical help today",
      text: "This could be a deep vein thrombosis (a blood clot in the leg). Do not massage your leg. Call NHS 111 today. If you are also short of breath or have chest pain, call 999.",
      calls: [
        { number: "111", label: "Call NHS 111" },
        { number: "999", label: "Short of breath? Call 999" },
      ],
    },
  },
  {
    id: "saddle",
    level: "red",
    text: "Have you had numbness around your groin, bottom or inner thighs, or new problems controlling your bladder or bowels?",
    advice: "This can be a sign of a serious nerve problem in the back. Call 999 or go to A&E now.",
    asked: ["before", "followUp"],
    emergency: {
      title: "Call 999 or go to A&E now",
      text: "This can be a sign of a serious nerve problem in your back that needs urgent treatment. Do not have a massage.",
      calls: [{ number: "999", label: "Call 999" }],
    },
  },
  {
    id: "weakness",
    level: "amber",
    text: "Have you noticed new weakness in an arm or leg, or new numbness or tingling?",
    advice: "We'll pause suggestions. Please call NHS 111 or see your GP before your next massage.",
    asked: ["before", "followUp"],
  },
  {
    id: "swelling",
    level: "amber",
    text: "Is there new swelling, heat or redness anywhere else?",
    advice: "Avoid massaging this area. See your GP if it doesn't settle in a few days.",
    asked: ["before"],
  },
  {
    id: "injury",
    level: "amber",
    text: "Have you had a fall, knock or new injury?",
    advice: "Please get it checked by your GP or NHS 111 before any massage on that area.",
    asked: ["before"],
  },
  {
    id: "unwell",
    level: "amber",
    text: "Have you felt generally unwell, for example with a fever?",
    advice: "Massage is best left until you feel well again. Call NHS 111 if you're worried.",
    asked: ["before"],
  },
  {
    id: "night",
    level: "amber",
    text: "Has discomfort been strong enough to wake you at night?",
    advice: "Discomfort that wakes you should be checked. Please book an appointment with your GP.",
    asked: ["followUp"],
  },
  {
    id: "other",
    level: "amber",
    text: "Has anything else new or worrying happened, such as a fall, an injury or a fever?",
    advice: "Please get it checked by your GP or NHS 111 before your next massage.",
    asked: ["followUp"],
  },
  {
    id: "pregnancy",
    level: "info",
    pregnancyOnly: true,
    text: "Are you pregnant or could you be, or have you given birth in the last 6 weeks?",
    advice: "Thanks for telling us. Your therapist will adapt your massage, for example how you lie. If you have any pregnancy complications, check with your midwife or GP first.",
    asked: ["before"],
  },
  {
    id: "healthChange",
    level: "info",
    text: "Has anything changed in your health or medicines since your health check?",
    advice: "Thanks. Please update your health check so your therapist has the latest before your session.",
    asked: ["before"],
  },
];

/* Full health check (in the assessment): renewed on a schedule the therapist chooses. */
export const healthCheckRenewal = {
  options: [12, 24] as const,
  defaultMonths: 12,
  label: "Renew each client's full health check",
  hint: "Before every session clients answer a short safety check. The full health check is renewed on this schedule, or sooner if they tell you their health has changed.",
};

export const safetyResult = {
  red: {
    title: "Please get help now",
    body: "Based on your answers, massage isn't safe right now. Follow the advice below. We've also let your therapist know.",
  },
  amber: {
    title: "Let's pause for now",
    body: "Some answers need checking by your GP or NHS 111 first. We've shared your answers with your therapist.",
  },
  mistake: "I pressed Yes by mistake",
  footer: "This check does not replace medical advice. If you're unsure, contact your GP or NHS 111.",
};

/** The questions this client is asked, given where they are and their profile. */
export function safetyQuestionsFor(askPregnancy: boolean, context: SafetyContext = "before") {
  return safetyQuestions.filter((q) => q.asked.includes(context) && (!q.pregnancyOnly || askPregnancy));
}

export const wellnessDisclaimer =
  "Recovery Loop supports your recovery between sessions. It doesn't diagnose or give medical advice.";

export const tensionLabels = ["None", "Light", "Moderate", "High"] as const;

/*
  Rating scales. All comfort and activity ratings use the same 0 to 10 slider, so before,
  straight after and follow-up answers can be compared.
  - Comfort: an 11-point numeric rating scale (NRS), the most widely validated self-report scale
    for how the body feels (Hawker et al. 2011). Worded as comfort, not pain.
  - Usual activity: modelled on the Patient-Specific Functional Scale (Stratford et al. 1995),
    0 = can't do it at all, 10 = can do it as well as before.
  The message under the slider is fixed text chosen by the number, never AI.
*/
export const comfortQuestion = "How comfortable does it feel today?";
export const comfortScaleEnds = ["Very uncomfortable", "Completely comfortable"] as const;
export const activityQuestion = "How well can you do your usual activity?";
export const activityScaleEnds = ["Not at all", "As well as before"] as const;

/*
  Your activities (Patient-Specific Functional Scale, Stratford et al. 1995).
  In the assessment the client names up to 3 everyday activities that are hard right now and
  rates each 0 to 10. Each follow-up asks about those same activities. The score is the average.
*/
export const myActivities = {
  max: 3,
  title: "Activities that are hard right now",
  hint: "Name up to 3 everyday things your body makes harder at the moment, and say how well you can do each today. We'll ask about the same ones in your follow-ups.",
  placeholder: "For example, running more than 10 km",
  rateLabel: "How well can you do this today?",
  followUpTitle: "Your activities",
  followUpRate: "How well can you do this now?",
  ends: ["Can't do it at all", "As well as before"] as const,
};
export type MyActivity = { id: string; text: string; baseline: number };

/*
  Global Rating of Change: one standard question asked at every follow-up. A 7-point scale
  from "Much worse" to "Much better", widely used and easy to answer (Kamper et al. 2009).
  It asks how the client feels, not whether they've booked again.
*/
export const changeQuestion = "Compared with before your session, how do you feel now?";
export const changeLabels = ["Much worse", "Worse", "A little worse", "About the same", "A little better", "Better", "Much better"] as const;
/** -3..+3 to its label */
export const changeLabel = (v: number) => changeLabels[v + 3];

/*
  What "better" means. A change of 2 or more points on a 0 to 10 rating is the smallest change
  people usually notice as meaningful (Farrar et al. 2001; Salaffi et al. 2004). Every place that
  says "better" or "improved" uses this rule.
*/
export const MEANINGFUL_CHANGE = 2;

export const comfortFeedback = {
  before: [
    { upTo: 3, text: "Thanks for telling us. Your therapist will check in on any sore spots before starting." },
    { upTo: 6, text: "Got it. Your therapist will ask about areas to focus on or avoid." },
    { upTo: 10, text: "Good to hear you're feeling good." },
  ],
  after: [
    { upTo: 3, text: "Thanks. Tenderness for a day or two can be normal after firm work. Your follow-ups will show how it settles." },
    { upTo: 6, text: "Thanks. Your follow-ups will show how this changes over the next few days." },
    { upTo: 10, text: "Great, that's saved." },
  ],
};

// "What do you do to stay active?" (assessment and profile)
export const activityOptions = {
  question: "What do you do to stay active?",
  items: ["Running", "Gym", "Cycling", "Swimming", "Walking", "Hiking", "Team sport", "Tennis or padel", "Yoga or Pilates", "Dance", "Climbing", "Martial arts"],
  other: "Something else",
  otherLabel: "What else do you do?",
  otherPlaceholder: "For example, rowing or bouldering",
  none: "Not active right now",
};

// Gender and body figure. Inclusive options; the body map figure can be changed separately.
export const genderOptions = ["Woman", "Man", "Non-binary", "Prefer to self-describe", "Prefer not to say"] as const;
export type Gender = (typeof genderOptions)[number];
export const figureOptions = [
  { id: "feminine", label: "Feminine figure" },
  { id: "masculine", label: "Masculine figure" },
  { id: "neutral", label: "Neutral figure" },
] as const;
export type Figure = (typeof figureOptions)[number]["id"];
export const pregnancyToggle = {
  label: "Include a pregnancy question in my safety checks",
  hint: "Anyone who could be pregnant should keep this on. It helps your therapist adapt your massage.",
};

// Client-reported body map
export const reportedMap = {
  question: "Where do you feel tight or sore?",
  hint: "Tap each area on the body. Left and right are separate. Turn the body to reach your back and sides.",
  empty: "Nothing chosen yet. Tap an area, or pick from the list.",
  listLabel: "Or pick an area from a list…",
};

/*
  The two body maps for one session, shown side by side in history.
  Tone: two moments in time, never a verdict. The client's map is how it felt to them;
  the therapist's map is what they found by hand. Neither "confirms" or "corrects" the other.
*/
export const bodyMapPair = {
  // Tab labels. {name} is the therapist (client view) or the client (therapist view).
  felt: { client: "Where you felt it", therapist: "Where {name} felt it" },
  found: { client: "What {name} found", therapist: "What you found" },
  feltKey: "Tight or sore before the session",
  tableTitle: "Area by area",
  colBefore: "Before",
  colSession: "In the session",
  feltCell: "Tight or sore",
  notMarked: "Not marked",
  notWorked: "Not worked on",
  show: "See both body maps",
  hide: "Hide body maps",
  reviewTitle: "Body map: before and in the session",
  reviewNote: "Both maps are saved in {name}'s history.",
};
export const fill = (s: string, name: string) => s.replace("{name}", name);
export const homeAdviceQuestion = "Did you do the home care your therapist suggested?";

/*
  Home care (Personalise). Built on the research on sticking with home exercise:
  - Few items: adherence drops as programmes get longer, so at most 3 per session.
  - A suggested time for each item, chosen by the therapist (a cue for when to do it).
  - A check at each follow-up, item by item, and the client sees their own record of it.
  Reviews: Peek et al. 2016; Argent, Daly & Caulfield 2018 (home exercise adherence).
*/
export const homeCare = {
  max: 3,
  title: "Home care",
  intro: "Up to 3 things, each with a suggested time. Fewer is easier to keep up.",
  whenOptions: [
    "Morning and evening",
    "Once a day",
    "After each run or workout",
    "During work breaks",
    "Before bed",
    "Before your next long run",
    "The day before an event",
  ],
  suggested: "Suggested time",
  checkQuestion: "Did you do these?",
  answers: ["Yes", "Partly", "No"] as const,
  progress: "Home care done",
};
export type HomeCareItem = { id: string; text: string; when: string };

export const deleteAccountWarning =
  "This deletes your passport, session summaries and check-in answers. You have 7 days to change your mind, then it's gone for good. Anyone you've shared with loses access straight away.";

/*
  --- HOPS: the therapist's assessment ---
  History, Observation, Palpation, Special tests: the standard assessment taught on UK
  Level 4 and 5 sports massage and soft tissue therapy courses.
  - History comes from the client (assessment, before-session answers and their body map).
  - Observation, Palpation and Special tests are recorded by the therapist.
  Findings are recorded as what was seen, felt and found. They are not a diagnosis.
  DRAFT lists for the clinical advisor to confirm.
*/
export const hops = {
  title: "Assessment (HOPS)",
  intro: "History, Observation, Palpation, Special tests. Record what you found. These are findings, not a diagnosis.",
  steps: [
    { id: "H", name: "History", from: "From the client" },
    { id: "O", name: "Observation", from: "What you saw" },
    { id: "P", name: "Palpation", from: "What you felt" },
    { id: "S", name: "Special tests", from: "What you tested" },
  ],
  observation: [
    "Posture looks even",
    "Head forward",
    "Rounded shoulders",
    "One shoulder higher",
    "One hip higher",
    "Uneven weight through the feet",
    "Limping or guarded movement",
    "Swelling",
    "Bruising or skin change",
    "One side looks bulkier or smaller",
  ],
  palpationFindings: ["Tender to touch", "Warm", "Trigger point", "Knotted or fibrous", "Puffy or swollen"],
  testResults: ["Normal", "Restricted", "Brought on symptoms", "Not tested"] as const,
  // Tests with a unit also take a number. Measured tests are far more reliable for tracking change
  // than a yes/no result (for example knee-to-wall in cm: Bennell et al. 1998).
  tests: [
    { id: "arom", name: "Active range of movement", what: "The client moves the joint themselves" },
    { id: "prom", name: "Passive range of movement", what: "You move the joint while they relax" },
    { id: "resisted", name: "Resisted movement", what: "Strength and comfort against your resistance" },
    { id: "ktw", name: "Knee-to-wall", what: "How far the ankle bends", unit: "cm" },
    { id: "slr", name: "Straight leg raise", what: "Back of the thigh and sciatic nerve", unit: "°" },
    { id: "slump", name: "Slump test", what: "Nerve tension down the back and leg" },
    { id: "thomas", name: "Thomas test", what: "Front of the hip" },
    { id: "ober", name: "Ober's test", what: "Outer hip and IT band" },
    { id: "trendelenburg", name: "Trendelenburg test", what: "Hip stability on one leg" },
    { id: "faber", name: "FABER test", what: "Hip and pelvis" },
    { id: "apley", name: "Apley's scratch test", what: "Shoulder range", unit: "cm" },
    { id: "calfraise", name: "Single-leg calf raise", what: "Calf strength and endurance", unit: "raises" },
  ] as { id: string; name: string; what: string; unit?: string }[],
  // Palpation is a skilled but personal judgement: two therapists often rate the same area
  // differently. Tension is only ever compared within one therapist's records.
  tensionNote: "Tension is how tight an area felt to one therapist's hands, so it's only compared within the same therapist's records.",
  referNote:
    "If a test brings on worrying symptoms, or you find a safety concern, stop and suggest the client sees their GP or a physiotherapist.",
};
export type TestResult = (typeof hops.testResults)[number];

export const aiDraftNotice =
  "AI draft. Check every item before approving. Nothing is shared until you approve.";

// --- Session journey: what the client is asked before and straight after a session ---
// PLACEHOLDER wording for advisor review. Comfort and "how it feels" only.
export const beforeSession = {
  title: "Before your session",
  intro: "Tell your therapist how things feel today, in your own words. It takes about a minute.",
  comfortQuestion: "How comfortable do you feel today?",
  areasQuestion: "Where do you feel tight or sore?",
  wordsQuestion: "What's been bothering you?",
  wordsPlaceholder: "For example, my left calf has felt tight since Sunday's run",
  hopeQuestion: "What would you like from this session?",
  hopePlaceholder: "For example, to be ready for my long run next weekend",
  safetyTitle: "A few safety questions",
};

export const afterSession = {
  title: "How was your session?",
  intro: "Two quick questions while it's fresh. Your answers go into your passport.",
  ratingQuestion: "How was the session for you?",
  ratingLabels: ["Not good", "Could be better", "OK", "Good", "Really good"],
  comfortQuestion: "How comfortable do you feel right now?",
  wordsQuestion: "Anything you noticed? (optional)",
  wordsPlaceholder: "For example, my calf felt lighter straight away",
};

export const journeySteps = {
  before: "Before",
  session: "The session",
  after: "Straight after",
  followUps: "Follow-ups",
};

export const sessionRatingLabels = afterSession.ratingLabels;

// --- Assessment (one-off, about 3 minutes) ---
// DRAFT for the clinical advisor and insurer to sign off before any real client uses it.
// It follows the usual shape of a UK massage consultation form: lifestyle, how it feels,
// a health check for reasons to adapt or delay massage, preferences, and informed consent.
// It records what the client tells us. It does not diagnose and it never decides anything by itself.
export const assessment = {
  title: "Your assessment",
  intro: "Mostly taps, about 3 minutes. Your therapist reads it before your session so you don't start from scratch.",
  steps: ["About you", "How it feels", "Health check", "Preferences", "Consent"],

  workTypes: ["Mostly sitting", "On my feet", "Lifting or manual work", "Driving", "A mix"],
  activities: ["Running", "Gym", "Cycling", "Swimming", "Team sport", "Walking", "Yoga or Pilates", "Not active right now"],
  activityLevels: ["Rarely", "1–2 times a week", "3–4 times a week", "5 or more"],

  howLong: ["A few days", "A few weeks", "A few months", "Longer", "It comes and goes"],
  feelsLike: ["Tight", "Achy", "Stiff", "Sore to touch", "Tired or heavy", "Sharp at times"],
  worseWith: ["Sitting", "Standing", "Exercise", "Lifting", "First thing in the morning", "End of the day", "Nothing in particular"],

  // Each group has a short reason, so clients see why we ask.
  health: [
    {
      id: "today",
      title: "Today",
      why: "Massage is best left for another day if you're unwell.",
      items: [
        { id: "fever", text: "A fever, or feeling generally unwell", urgent: false },
        { id: "infection", text: "An illness others could catch, or a skin infection", urgent: false },
      ],
    },
    {
      id: "recent",
      title: "In the last few weeks",
      why: "Your therapist may need to avoid an area or check with you first.",
      items: [
        { id: "injury", text: "A new injury, fall or accident", urgent: false },
        { id: "surgery", text: "An operation in the last 6 months", urgent: false },
        { id: "swelling", text: "New swelling, heat or redness in a leg or arm", urgent: true },
        { id: "numbness", text: "New numbness, tingling or weakness", urgent: true },
      ],
    },
    {
      id: "conditions",
      title: "Things your therapist should know about",
      why: "These rarely stop a massage. They help your therapist adapt it, or suggest you check with your GP first.",
      items: [
        { id: "clot", text: "A blood clot (DVT), now or in the past", urgent: false },
        { id: "heart", text: "A heart or circulation condition, or high or low blood pressure", urgent: false },
        { id: "cancer", text: "Cancer, or treatment for cancer", urgent: false },
        { id: "diabetes", text: "Diabetes", urgent: false },
        { id: "epilepsy", text: "Epilepsy", urgent: false },
        { id: "bones", text: "Osteoporosis, or a broken bone in the last 3 months", urgent: false },
        { id: "skin", text: "A skin condition, cuts, bruises or varicose veins in the area", urgent: false },
        { id: "pregnant", text: "Pregnant, or gave birth in the last 6 weeks", urgent: false },
        { id: "medication", text: "Blood thinners, or other regular medication", urgent: false },
        { id: "allergy", text: "Allergies, for example to oils, nuts or latex", urgent: false },
      ],
    },
  ],
  healthNone: "None of these apply to me",
  healthYesNote:
    "Thanks for telling us. Your therapist will talk this through with you before your session. Some things mean the massage is adapted, or that it's best to check with your GP first.",
  // Fixed signposting. Never written or changed by AI.
  healthUrgent: {
    title: "Please get this checked before a massage",
    body: "New swelling, heat or redness in a limb, or new numbness or weakness, should be looked at by a health professional. Contact your GP or call NHS 111. If it feels like an emergency, call 999.",
  },

  pressure: ["Light", "Medium", "Firm", "Not sure yet"],
  goalPlaceholder: "For example, to run a half marathon in May without my calf tightening up",
  avoidPlaceholder: "For example, my left knee, or my feet",

  consent: [
    { id: "accurate", text: "What I've told you is correct as far as I know, and I'll tell my therapist if anything changes." },
    { id: "treatment", text: "I agree to massage treatment. I can ask my therapist to change the pressure or stop at any time." },
    { id: "notmedical", text: "I understand massage is not a substitute for medical advice, and my therapist may suggest I see my GP." },
  ],
  consentNote: "Each box is separate and none is ticked for you. Your data choices are in Privacy.",
};