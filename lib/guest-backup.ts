import { experiences, goals, languageNames } from "./curriculum.ts";
import type { Guest } from "./guest.ts";
import { mistakeCategories } from "./revision.ts";
import type { Mistake, Review } from "./revision.ts";

import type { Experience, Goal, Language } from "./curriculum.ts";

export type GuestProgress = {
  language: Language;
  goal: Goal;
  experience: Experience;
  minutes: number;
  completed: string[];
  solved: string[];
  reviews: Record<string, Review>;
  mistakes: Record<string, Mistake>;
  externalCompleted: string[];
  patternsSolved: string[];
};
export const guestBackupLimit = 1024 * 1024;

export function progressOf(profile: GuestProgress): GuestProgress {
  const { language, goal, experience, minutes, completed, solved, reviews, mistakes, externalCompleted, patternsSolved } = profile;
  return { language, goal, experience, minutes, completed, solved, reviews, mistakes, externalCompleted, patternsSolved };
}

export function createGuestBackup(profile: Guest) {
  return JSON.stringify({ version: 1, progress: progressOf(profile) }, null, 2);
}

const record = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const slug = (value: unknown): value is string => typeof value === "string" && /^[a-z0-9-]{1,120}$/.test(value);
const slugs = (value: unknown): value is string[] => Array.isArray(value) && value.every(slug);
const natural = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0;

function recordOf<T>(value: unknown, isValue: (item: unknown) => item is T): value is Record<string, T> {
  return record(value) && Object.entries(value).every(([key, item]) => slug(key) && isValue(item));
}

function validReview(value: unknown): value is Review {
  return record(value) && natural(value.dueAt) && natural(value.intervalDays)
    && natural(value.attempts) && natural(value.misses) && value.misses <= value.attempts;
}

function validMistake(value: unknown): value is Mistake {
  return record(value) && typeof value.reason === "string" && typeof value.note === "string"
    && mistakeCategories.some(category => category === value.category) && natural(value.updatedAt);
}

export function validProgress(value: unknown): value is GuestProgress {
  return record(value)
    && typeof value.language === "string" && Object.hasOwn(languageNames, value.language)
    && typeof value.goal === "string" && Object.hasOwn(goals, value.goal)
    && typeof value.experience === "string" && Object.hasOwn(experiences, value.experience)
    && typeof value.minutes === "number" && [10, 15, 25, 40, 60].includes(value.minutes)
    && slugs(value.completed) && slugs(value.solved) && slugs(value.externalCompleted) && slugs(value.patternsSolved)
    && recordOf(value.reviews, validReview) && recordOf(value.mistakes, validMistake);
}

export function parseGuestBackup(raw: string): GuestProgress | null {
  if (new TextEncoder().encode(raw).byteLength > guestBackupLimit) return null;
  try {
    const backup: unknown = JSON.parse(raw);
    return record(backup) && backup.version === 1 && validProgress(backup.progress)
      ? progressOf(backup.progress) : null;
  } catch {
    return null;
  }
}

export function mergeGuestBackup(local: Guest, backup: GuestProgress): Guest {
  const reviews = { ...local.reviews };
  for (const [id, incoming] of Object.entries(backup.reviews)) {
    const current = Object.hasOwn(reviews, id) ? reviews[id] : undefined;
    if (!current || incoming.attempts > current.attempts
      || (incoming.attempts === current.attempts && incoming.dueAt < current.dueAt)) {
      reviews[id] = incoming;
    }
  }

  const mistakes = { ...local.mistakes };
  for (const [id, incoming] of Object.entries(backup.mistakes)) {
    const current = Object.hasOwn(mistakes, id) ? mistakes[id] : undefined;
    if (!current || incoming.updatedAt > current.updatedAt) mistakes[id] = incoming;
  }

  return {
    ...local,
    ...backup,
    completed: [...new Set([...local.completed, ...backup.completed])],
    solved: [...new Set([...local.solved, ...backup.solved])],
    externalCompleted: [...new Set([...local.externalCompleted, ...backup.externalCompleted])],
    patternsSolved: [...new Set([...local.patternsSolved, ...backup.patternsSolved])],
    reviews, mistakes, contestRound: local.contestRound,
  };
}
