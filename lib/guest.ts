"use client";

import { useSyncExternalStore } from "react";
import { contestScore } from "./contest";
import type { ContestRound } from "./contest";
import type { PracticeMetrics } from "./practice-metrics";
import { addStudyActivity } from "./study-progress";
import type { StudyActivity } from "./study-progress";
import { mergeGuestBackup, progressOf } from "./guest-backup";
import type { GuestProgress } from "./guest-backup";
import { applyProgressEdits, emptyProgress, progressChanged } from "./progress-sync";

export type Guest = GuestProgress & {
  contestRound: ContestRound | null;
  activity: StudyActivity;
  daily?: { date: string; lesson: string };
  showMilestones?: boolean;
  openedLessons?: string[];
  practiceMetrics?: PracticeMetrics;
  bestSprintScore?: number;
};
type Snapshot = Guest & { syncBase?: GuestProgress };

const key = "algoascend-guest-v1";
const defaults: Snapshot = { ...emptyProgress, contestRound: null, activity: {} };
const memory = new Map<string, string>();
const storageWriteFailures = new Set<string>();
let currentKey = key;

function accountKey(userId: string) {
  return `algoascend-account/${userId}`;
}

function read(storageKey = currentKey): string | null {
  if (storageWriteFailures.has(storageKey)) return memory.get(storageKey) ?? null;
  try { return localStorage.getItem(storageKey) ?? null; } catch { return memory.get(storageKey) ?? null; }
}

export function subscribeProgress(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(key, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(key, listener);
  };
}

function decode(snapshot: string | null): Snapshot {
  try { return snapshot ? { ...defaults, ...JSON.parse(snapshot) } : defaults; } catch { return defaults; }
}

function write(storageKey: string, data: Snapshot) {
  const serialized = JSON.stringify(data);
  if (read(storageKey) === serialized) return !storageWriteFailures.has(storageKey);
  memory.set(storageKey, serialized);
  try {
    localStorage.setItem(storageKey, serialized);
    storageWriteFailures.delete(storageKey);
  } catch {
    storageWriteFailures.add(storageKey);
  }
  window.dispatchEvent(new Event(key));
  return !storageWriteFailures.has(storageKey);
}

export function useGuest() {
  return decode(useSyncExternalStore(subscribeProgress, read, () => null));
}

export function currentProgressScope() {
  return currentKey;
}

export function updateGuest(update: (profile: Guest) => Guest, scope = currentKey, track = true) {
  if (scope !== currentKey) return false;
  const snapshot = decode(read());
  const next = update(snapshot);
  const activity = track ? addStudyActivity(snapshot.activity, new Date(), {
    lessons: Math.max(0, next.completed.length - snapshot.completed.length),
    solves: Math.max(0, next.solved.length - snapshot.solved.length),
    reviews: Object.entries(next.reviews).reduce((count, [id, review]) =>
      count + Math.max(0, review.attempts - (snapshot.reviews[id]?.attempts ?? 0)), 0),
  }) : snapshot.activity;
  const bestSprintScore = Math.max(snapshot.bestSprintScore ?? 0, next.contestRound?.format && next.contestRound.format !== "signal-sprint" ? 0 : contestScore(next.contestRound));
  return write(currentKey, { ...next, activity, bestSprintScore, syncBase: snapshot.syncBase });
}

export function bindProgressAccount(userId: string | null) {
  const next = userId ? accountKey(userId) : key;
  if (currentKey === next) return;
  currentKey = next;
  window.dispatchEvent(new Event(key));
}

export function readAccountProgress(userId: string) {
  const state = decode(read(accountKey(userId)));
  return { base: state.syncBase ?? emptyProgress, progress: progressOf(state) };
}

export function applyAccountProgress(userId: string, sent: GuestProgress, remote: GuestProgress) {
  const storageKey = accountKey(userId);
  const state = decode(read(storageKey));
  const local = progressOf(state);
  const progress = applyProgressEdits(remote, sent, local);
  if (state.syncBase && !progressChanged(state.syncBase, remote) && !progressChanged(local, progress)) return;
  write(storageKey, { ...state, ...progress, syncBase: remote });
}

export function importBrowserGuest(userId: string) {
  if (currentKey !== accountKey(userId)) return false;
  return updateGuest(profile => mergeGuestBackup(profile, progressOf(decode(read(key)))), currentKey, false);
}
