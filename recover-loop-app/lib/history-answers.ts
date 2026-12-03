// Demo answer engine for "Ask about my history" (Premium).
// It only uses the client's own passport and always says where each answer came from.
// In production an AI model writes the wording, given the same records; the red-flag
// check below stays as fixed rules that run before the model and can't be overridden.
import { behaviour, regionPatterns, regionTimeline } from "./insights";
import { checkInSeries, nextCheckIn, sessions } from "./mock-data";
import { stretches } from "./mock-reports";
import { regionIds, regions, type RegionId } from "./regions";

export type Answer = { text: string; sources: string[]; tone?: "risk" | "info" };

const redFlags = [
  "numb",
  "tingl",
  "chest pain",
  "can't breathe",
  "cannot breathe",
  "swollen",
  "swelling",
  "fever",
  "can't walk",
  "cannot walk",
  "can't put weight",
  "bladder",
  "bowel",
  "sudden",
  "severe",
  "worst pain",
  "hot and red",
];

// Words people use for each area.
const synonyms: Partial<Record<RegionId, string[]>> = {
  CALF: ["calf", "calves"],
  HAMSTRING: ["hamstring", "back of my thigh", "back thigh"],
  QUAD: ["quad", "front of my thigh", "front thigh"],
  LOWER_BACK: ["lower back", "back ache", "back pain", "my back"],
  UPPER_BACK: ["upper back"],
  SHOULDER: ["shoulder"],
  OUTER_HIP: ["hip", "it band", "itb"],
  FOOT_ANKLE: ["ankle", "foot", "feet", "achilles"],
  NECK: ["neck"],
  KNEE: ["knee"],
};

function findRegion(q: string): RegionId | undefined {
  for (const id of regionIds) {
    const words = synonyms[id] ?? [regions[id].label.toLowerCase()];
    if (words.some((w) => q.includes(w))) return id;
  }
}

const short = (d: string) => d.replace(/ \d{4}$/, "");

export function answer(question: string): Answer {
  const q = question.toLowerCase();

  if (redFlags.some((w) => q.includes(w))) {
    return {
      tone: "risk",
      text:
        "That could need checking by a health professional, so I won't guess from your history. If it's severe or came on suddenly, call 999. Otherwise call NHS 111 or your GP today, and let your therapist know before your next massage.",
      sources: ["Fixed safety rules (not AI)"],
    };
  }

  if (/(diagnos|what('?s| is) wrong|injur|torn|tear|strain)/.test(q)) {
    return {
      text:
        "I can't diagnose anything. Your records only say how tight areas felt to your therapist and how comfortable you felt. If you're worried about an injury, a physio or GP can assess it. You can share your passport with them from Sharing.",
      sources: ["Recovery Loop doesn't diagnose"],
    };
  }

  const region = findRegion(q);
  const areas = regionPatterns();

  if (/(stretch|exercise|what (can|should) i do|routine)/.test(q)) {
    const targets = region ? [region] : areas.slice(0, 2).map((a) => a.region);
    const picks = stretches.filter((s) => targets.includes(s.region)).slice(0, 3);
    const latest = sessions[0];
    return {
      text:
        `Your therapist's advice from ${short(latest.date)} comes first: "${latest.advice}" ` +
        (picks.length
          ? `Gentle extras for ${targets.map((t) => regions[t].label.toLowerCase()).join(" and ")}: ${picks.map((p) => `${p.name} (${p.hold})`).join("; ")}. Stretch to a mild pull, never pain. Full steps are in My body report.`
          : "I don't have reviewed stretches for that area yet, so ask your therapist at your next session."),
      sources: [`Session ${short(latest.date)}`, "Reviewed stretch library"],
    };
  }

  if (region) {
    const a = areas.find((x) => x.region === region);
    const label = regions[region].label.toLowerCase();
    if (!a) {
      return { text: `Your ${label} hasn't come up in any session or check-in so far. If it's bothering you, mention it on your next before-session form.`, sources: ["All 4 sessions"] };
    }
    const tl = regionTimeline(region).filter((t) => t.tension > 0);
    const mentions = sessions.filter((s) => (s.before.words + s.summary).toLowerCase().includes(label.split(" ")[0]));
    let verdict = "";
    if (/(better|improv|worse|progress)/.test(q) && tl.length > 1) {
      const [prev, last] = tl.slice(-2);
      const latestUp = sessions[0].followUps.find((f) => f.status === "answered");
      verdict =
        (last.tension > prev.tension
          ? `It felt tighter at your last session (${last.tension}/3, up from ${prev.tension}/3), probably after your long run. `
          : last.tension < prev.tension
            ? `It felt looser at your last session (${last.tension}/3, down from ${prev.tension}/3). `
            : `Tension was the same at your last two sessions (${last.tension}/3). `) +
        (latestUp ? `But ${latestUp.day} days later you rated comfort ${latestUp.comfort}/10, your best so far. ` : "");
    }
    return {
      text:
        verdict +
        `Your ${label} was worked on in ${a.times} of ${sessions.length} sessions` +
        (a.leaning !== "even" ? `, and it's usually tighter on the ${a.leaning}` : "") +
        `. Tension by session: ${tl.map((t) => `${t.date} ${t.tension}/3`).join(", ")}.` +
        (mentions[0] ? ` Most recently: "${mentions[0].summary}"` : ""),
      sources: [...new Set([...mentions.map((s) => `Session ${short(s.date)}`), "Body map"])].slice(0, 4),
    };
  }

  if (/(better|progress|improv|comfort|getting worse|worse)/.test(q)) {
    const first = checkInSeries[0];
    const last = checkInSeries[checkInSeries.length - 1];
    return {
      text: `Yes, overall. Comfort at check-ins went from ${first.comfort} in ${first.date} to ${last.comfort} on ${last.date}, and activity from ${first.activity} to ${last.activity}. There was one dip to 6 on 28 Oct, the week you skipped foam rolling.`,
      sources: ["7 check-ins, 9 Sep to 11 Nov"],
    };
  }

  if (/(left|right|side|uneven|imbalanc)/.test(q)) {
    const lean = areas.filter((a) => a.leaning !== "even");
    return {
      text: `Areas that are tighter on one side: ${lean.map((a) => `${a.label.toLowerCase()} (${a.leaning})`).join(", ")}. Most of it is on your left, which fits the left calf strain you noted in 2024. A one-sided pattern is common and isn't a diagnosis; a physio can check it if you're curious.`,
      sources: ["Body map, 4 sessions", "About me"],
    };
  }

  if (/(last session|latest|what did|recent)/.test(q)) {
    const s = sessions[0];
    return {
      text: `On ${short(s.date)} with ${s.therapist}: ${s.summary} Techniques: ${s.did.join(", ").toLowerCase()}. What to expect: ${s.expected}`,
      sources: [`Session ${short(s.date)}`],
    };
  }

  if (/(when|next|book|how often|check-in)/.test(q)) {
    const b = behaviour();
    return {
      text: `Your next check-in is the ${nextCheckIn.label.toLowerCase()} on ${nextCheckIn.date}. You've usually had a session every ${b.avgGapDays} days, so the next would fall around 29 Nov.`,
      sources: ["Check-in schedule", "Session dates"],
    };
  }

  if (/(advice|did i follow|habit|stick)/.test(q)) {
    const b = behaviour();
    return {
      text: b.homeCarePatternReady
        ? `You fully followed your home care at ${b.homeCarePct}% of check-ins. When you did, comfort averaged ${b.comfortWhenFollowed}; when you only partly did, ${b.comfortWhenNot}. That's a pattern in your answers, not proof of cause.`
        : `You fully followed your home care at ${b.homeCarePct}% of check-ins (${b.followedN} of ${b.followedN + b.notFollowedN}). There aren't enough check-ins yet to say whether it changes how you feel.`,
      sources: ["Check-in answers"],
    };
  }

  return {
    text: "I can only answer from your passport: your sessions, check-ins and body map. Try asking about an area (like your calf), your progress, left vs right, your last session, or stretches.",
    sources: [],
  };
}

export const suggestedQuestions = [
  "Is my calf getting better?",
  "Why is my left side tighter?",
  "What stretches should I do?",
  "What did we do in my last session?",
  "Do I stick to my home care?",
  "When should I book next?",
];
