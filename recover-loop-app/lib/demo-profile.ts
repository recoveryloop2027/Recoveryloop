"use client";

/*
  The demo client's profile choices that other screens depend on: gender, which body figure
  the 3D map uses, and whether the safety check includes the pregnancy question.
  Demo only: kept in this browser (localStorage), so a page refresh keeps the choice.
  In the real app this lives in the client's passport.
*/

import { useSyncExternalStore } from "react";
import type { Figure, Gender } from "@/copy/wording";

export type DemoProfile = {
  gender: Gender;
  selfDescribed: string;
  figure: Figure;
  askPregnancy: boolean;
};

const KEY = "rl-demo-profile";
const DEFAULT: DemoProfile = { gender: "Prefer not to say", selfDescribed: "", figure: "neutral", askPregnancy: true };

/** Sensible defaults when someone picks a gender. They can change both afterwards. */
export function defaultsFor(gender: Gender): Pick<DemoProfile, "figure" | "askPregnancy"> {
  if (gender === "Woman") return { figure: "feminine", askPregnancy: true };
  if (gender === "Man") return { figure: "masculine", askPregnancy: false };
  return { figure: "neutral", askPregnancy: true };
}

let current: DemoProfile | null = null;
const listeners = new Set<() => void>();

function read(): DemoProfile {
  if (current) return current;
  try {
    const raw = window.localStorage.getItem(KEY);
    current = raw ? { ...DEFAULT, ...(JSON.parse(raw) as Partial<DemoProfile>) } : DEFAULT;
  } catch {
    current = DEFAULT;
  }
  return current;
}

export function saveDemoProfile(patch: Partial<DemoProfile>) {
  current = { ...read(), ...patch };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Private mode or blocked storage: the choice still applies until the page is closed.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useDemoProfile(): DemoProfile {
  return useSyncExternalStore(subscribe, read, () => DEFAULT);
}
