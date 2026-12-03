// Sample data for the paid reports (therapist and client Premium).
// All people and comments are invented.
import type { RegionId } from "./regions";

/**
 * Feedback clients leave straight after a session ("How was it?") plus an optional
 * "anything we could do better?" box. Tags are picked by the client from a fixed list;
 * in production, free text is grouped into themes by AI and shown with the quotes it used.
 */
export type FeedbackEntry = {
  client: string;
  clientId: string;
  date: string;
  rating: number; // 1-5
  liked: string[];
  improve: string[];
  comment?: string;
  suggestion?: string;
};

export const likedThemes = [
  "Explained what she found",
  "Pressure was right",
  "Home advice was clear",
  "Felt listened to",
  "Check-ins were useful",
  "On time",
  "Easy to book",
] as const;

export const improveThemes = [
  "Session felt rushed",
  "More home exercises",
  "Pressure too firm",
  "Later evening slots",
  "Room temperature",
  "Price",
] as const;

export const feedback: FeedbackEntry[] = [
  { client: "Sam Patel", clientId: "c1", date: "8 Nov", rating: 5, liked: ["Explained what she found", "Home advice was clear", "Check-ins were useful"], improve: [], comment: "Calf felt lighter straight away. Loved seeing the body map." },
  { client: "Sam Patel", clientId: "c1", date: "18 Oct", rating: 4, liked: ["Pressure was right", "Felt listened to"], improve: ["More home exercises"], suggestion: "A couple of stretches I can do at my desk would help." },
  { client: "Aisha Rahman", clientId: "c4", date: "4 Nov", rating: 5, liked: ["Pressure was right", "Explained what she found", "On time"], improve: [], comment: "Best sports massage I've had in Birmingham." },
  { client: "Grace Mensah", clientId: "c6", date: "6 Nov", rating: 5, liked: ["Felt listened to", "Home advice was clear"], improve: ["Later evening slots"], suggestion: "Would love a 7pm slot after netball training." },
  { client: "Hannah Clarke", clientId: "c2", date: "1 Nov", rating: 4, liked: ["Pressure was right"], improve: ["Session felt rushed"], suggestion: "Last 10 minutes felt rushed, would pay for a longer session." },
  { client: "Ben Hughes", clientId: "c5", date: "21 Oct", rating: 3, liked: ["Explained what she found"], improve: ["Pressure too firm", "More home exercises"], comment: "Lower back was very sore the next day.", suggestion: "Ask me more during the session if it's too much." },
  { client: "Tom Reilly", clientId: "c3", date: "18 Sep", rating: 4, liked: ["Easy to book", "On time"], improve: ["Price"], suggestion: "A bundle of 3 sessions would make it easier to keep coming." },
  { client: "Liam O'Connor", clientId: "c7", date: "12 Sep", rating: 4, liked: ["Pressure was right"], improve: ["Later evening slots", "Room temperature"], suggestion: "Room was a bit cold." },
  { client: "Aisha Rahman", clientId: "c4", date: "14 Oct", rating: 5, liked: ["Home advice was clear", "Check-ins were useful"], improve: [] },
  { client: "Grace Mensah", clientId: "c6", date: "9 Oct", rating: 4, liked: ["Explained what she found"], improve: ["More home exercises"], suggestion: "Videos of the stretches would help me remember them." },
];

/**
 * When a client hasn't booked for 6 weeks, their next check-in asks one optional question.
 * The answer is shared with the therapist only if the client agrees on that screen.
 */
export const stoppedReasons = [
  { client: "Tom Reilly", clientId: "c3", date: "2 Nov", reason: "Seeing someone closer to home", sharedNote: "Moved jobs, now near Solihull. Thanks Maya!" },
  { client: "Liam O'Connor", clientId: "c7", date: "10 Nov", reason: "Cost", sharedNote: "Money is tight this month, will be back in the new year." },
  { client: "(Did not answer)", clientId: "", date: "", reason: "No answer", sharedNote: "" },
];

/** Care elsewhere that Sam chose to show Maya (from shares and co-care, client-consented only). */
export const careElsewhere = [
  { who: "Dr Lucy Ward", role: "Physio", date: "12 Nov 2026", what: "Running assessment. Calf-raise programme, 3 times a week. Happy for massage to continue.", source: "Co-care note Sam shared with you" },
  { who: "Dr Lucy Ward", role: "Physio", date: "2 Nov 2026", what: "Sam shared their passport (summaries and check-ins) for 30 days.", source: "Share Sam allowed you to see" },
];

/** Gentle stretches the advisor has signed off, matched to body regions. */
export type Stretch = {
  id: string;
  name: string;
  region: RegionId;
  hold: string;
  steps: string[];
  avoidIf: string;
};

export const stretches: Stretch[] = [
  { id: "st1", name: "Wall calf stretch", region: "CALF", hold: "30 seconds, 2 to 3 times each side", steps: ["Hands on a wall, the leg to stretch straight behind you.", "Keep the back heel down and lean forward until you feel a gentle pull in the calf."], avoidIf: "You feel sharp pain behind the ankle or in the Achilles." },
  { id: "st2", name: "Bent-knee calf stretch", region: "CALF", hold: "30 seconds, 2 times each side", steps: ["Same position as the wall stretch, but bend the back knee slightly.", "This reaches the lower calf, near the ankle."], avoidIf: "It pinches at the front of the ankle." },
  { id: "st3", name: "Lying hamstring stretch with a strap", region: "HAMSTRING", hold: "30 seconds, 2 times each side", steps: ["Lie on your back, a towel or strap round one foot.", "Raise the straight leg until you feel a gentle stretch behind the thigh."], avoidIf: "You feel tingling or pain down the leg." },
  { id: "st4", name: "Seated figure-four", region: "OUTER_HIP", hold: "30 seconds each side", steps: ["Sit tall, cross one ankle over the other knee.", "Lean forward slightly with a straight back."], avoidIf: "Your knee hurts in this position." },
  { id: "st5", name: "Kneeling hip-flexor stretch", region: "HIP_FLEXOR", hold: "30 seconds each side", steps: ["Kneel on one knee on a cushion, other foot in front.", "Tuck your hips under and shift forward gently."], avoidIf: "Kneeling is painful." },
  { id: "st6", name: "Standing quad stretch", region: "QUAD", hold: "30 seconds each side", steps: ["Hold a wall for balance and bring one heel towards your bottom.", "Keep knees together and stand tall."], avoidIf: "It hurts the front of the knee." },
  { id: "st7", name: "Knee hugs for the lower back", region: "LOWER_BACK", hold: "20 to 30 seconds, 3 times", steps: ["Lie on your back and hug both knees gently to your chest.", "Rock slowly side to side if that feels good."], avoidIf: "Back pain spreads into your leg." },
  { id: "st8", name: "Shoulder rolls and doorway chest stretch", region: "SHOULDER", hold: "10 rolls, then 30 seconds in the doorway", steps: ["Roll your shoulders slowly backwards 10 times.", "Forearms on a door frame, step through until you feel the front of the shoulders open."], avoidIf: "Your arm tingles or goes numb." },
  { id: "st9", name: "Thread the needle", region: "UPPER_BACK", hold: "5 slow reps each side", steps: ["On hands and knees, slide one arm under your body along the floor.", "Let your upper back turn and relax, then return."], avoidIf: "Kneeling or turning is painful." },
  { id: "st10", name: "Ankle circles", region: "FOOT_ANKLE", hold: "10 each way, each foot", steps: ["Sitting, lift one foot and draw slow circles with your toes."], avoidIf: "There is swelling you can't explain." },
];
