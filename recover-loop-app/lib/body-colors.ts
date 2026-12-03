import type { SpotKey } from "./regions";

// Tension 0-3, amber to coral (reserved for the body map)
export const tensionColors = ["#d9dedb", "#f0c46e", "#e38a52", "#c24f3a"];
// Sequential single hue (tape blue), light to dark, for "how often worked on"
export const frequencyColors = ["#dde2df", "#b9c6ef", "#7f97e0", "#4566cf", "#2a46a8"];

// Areas the client says feel tight or sore (their own map, before the therapist confirms)
export const reportedColor = "#7d6bd6";

export function reportedFills(spots: readonly SpotKey[]) {
  return Object.fromEntries(spots.map((s) => [s, reportedColor])) as Partial<Record<SpotKey, string>>;
}

export function tensionFills(spots: Partial<Record<SpotKey, number>>) {
  const out: Partial<Record<SpotKey, string>> = {};
  for (const [k, v] of Object.entries(spots)) if (v && v > 0) out[k as SpotKey] = tensionColors[v];
  return out;
}
