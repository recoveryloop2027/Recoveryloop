// Figures for the Premium reports, worked out from the passport record.
// Plain arithmetic only: no AI decides anything shown as a number here.
import { sessions, type SessionSummary } from "./mock-data";
import { feedback, improveThemes, likedThemes, type FeedbackEntry } from "./mock-reports";
import { parseSpot, regions, type RegionId, type SpotKey } from "./regions";

const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
export const round1 = (n: number) => Math.round(n * 10) / 10;

/**
 * Comparisons such as "comfort when home care was done vs not" need enough answers on each
 * side before we show them, and even then they show a link, not a cause ("may help").
 */
export const MIN_PER_GROUP = 3;

/*
  When is a client "at risk" of not coming back?
  - Until a client has 3 visits (2 gaps), we don't know their rhythm, so we use the therapist's
    default (45 days unless they change it in Check-in settings).
  - After that: 1.5 times the client's own usual (median) gap between visits, never under 14 days.
*/
export const AT_RISK_DEFAULT_DAYS = 45;
export const MIN_VISITS_FOR_PATTERN = 3;
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
export function returnWindow(gapsDays: number[], defaultDays = AT_RISK_DEFAULT_DAYS) {
  if (gapsDays.length < MIN_VISITS_FOR_PATTERN - 1) return { days: defaultDays, basis: "default" as const, usualGap: null };
  const usualGap = Math.round(median(gapsDays));
  return { days: Math.max(14, Math.round(usualGap * 1.5)), basis: "pattern" as const, usualGap };
}

/** Client behaviour between and around sessions. */
export function behaviour(list: SessionSummary[] = sessions) {
  const ups = list.flatMap((s) => s.followUps).filter((f) => f.status !== "scheduled");
  const answered = ups.filter((f) => f.status === "answered");
  const advice = answered.filter((f) => f.advice);
  const yes = advice.filter((f) => f.advice === "Yes");
  const notFully = advice.filter((f) => f.advice !== "Yes");
  const ratings = list.map((s) => s.after?.rating).filter((r): r is number => r !== undefined);
  const lifts = list.filter((s) => s.after).map((s) => s.after!.comfort - s.before.comfort);

  // Days between sessions (sessions are newest first)
  const dates = [...list].reverse().map((s) => new Date(s.date).getTime());
  const gaps = dates.slice(1).map((d, i) => Math.round((d - dates[i]) / 86_400_000));

  return {
    sessions: list.length,
    checkInsAnswered: answered.length,
    checkInsSent: ups.length,
    responsePct: ups.length ? Math.round((answered.length / ups.length) * 100) : 0,
    homeCarePct: advice.length ? Math.round((yes.length / advice.length) * 100) : 0,
    comfortWhenFollowed: round1(avg(yes.map((f) => f.comfort!))),
    comfortWhenNot: round1(avg(notFully.map((f) => f.comfort!))),
    followedN: yes.length,
    notFollowedN: notFully.length,
    /** Enough answers on both sides to show the home-care comparison at all. */
    homeCarePatternReady: yes.length >= MIN_PER_GROUP && notFully.length >= MIN_PER_GROUP,
    avgRating: round1(avg(ratings)),
    avgLift: round1(avg(lifts)),
    avgGapDays: Math.round(avg(gaps)),
    gaps,
  };
}

/** How often each region was worked on, its average tension, and left vs right. */
export function regionPatterns(list: SessionSummary[] = sessions) {
  const by: Partial<Record<RegionId, { times: number; tension: number[]; left: number; right: number; reported: number }>> = {};
  const get = (r: RegionId) => (by[r] ??= { times: 0, tension: [], left: 0, right: 0, reported: 0 });
  for (const s of list) {
    const seen = new Set<RegionId>();
    for (const [k, v] of Object.entries(s.spots) as [SpotKey, number][]) {
      const { region, side } = parseSpot(k);
      const e = get(region);
      if (!seen.has(region)) e.times++;
      seen.add(region);
      e.tension.push(v);
      if (side === "LEFT") e.left += v;
      if (side === "RIGHT") e.right += v;
    }
    for (const k of s.before.reported) get(parseSpot(k).region).reported++;
  }
  return (Object.entries(by) as [RegionId, NonNullable<(typeof by)[RegionId]>][])
    .map(([region, e]) => ({
      region,
      label: regions[region].label,
      times: e.times,
      reported: e.reported,
      avgTension: round1(avg(e.tension)),
      left: e.left,
      right: e.right,
      leaning: e.left > e.right ? ("left" as const) : e.right > e.left ? ("right" as const) : ("even" as const),
    }))
    .sort((a, b) => b.times - a.times || b.avgTension - a.avgTension);
}

/**
 * Tension in one region at each session, oldest first. Palpated tension is one therapist's
 * judgement, so the timeline only uses that therapist's sessions (the latest one's by default).
 */
export function regionTimeline(region: RegionId, list: SessionSummary[] = sessions, therapist = list[0]?.therapist) {
  return [...list].reverse().filter((s) => s.therapist === therapist).map((s) => {
    const vals = (Object.entries(s.spots) as [SpotKey, number][]).filter(([k]) => parseSpot(k).region === region).map(([, v]) => v);
    return { date: s.date.replace(/ \d{4}$/, ""), tension: vals.length ? Math.max(...vals) : 0 };
  });
}

/** Theme counts across feedback, for strengths and things to improve. */
export function feedbackSummary(list: FeedbackEntry[] = feedback) {
  const count = (themes: readonly string[], pick: (f: FeedbackEntry) => string[]) =>
    themes
      .map((t) => ({ theme: t, n: list.filter((f) => pick(f).includes(t)).length }))
      .filter((t) => t.n > 0)
      .sort((a, b) => b.n - a.n);
  const liked = count(likedThemes, (f) => f.liked);
  const improve = count(improveThemes, (f) => f.improve);
  const dist = [5, 4, 3, 2, 1].map((r) => ({ rating: r, n: list.filter((f) => f.rating === r).length }));
  return {
    responses: list.length,
    clients: new Set(list.map((f) => f.clientId)).size,
    avgRating: round1(avg(list.map((f) => f.rating))),
    dist,
    liked,
    improve,
    suggestions: list.filter((f) => f.suggestion),
    comments: list.filter((f) => f.comment),
  };
}
