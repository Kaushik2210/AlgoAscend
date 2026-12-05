import assert from "node:assert/strict";
import test from "node:test";
import { createGuestBackup, mergeGuestBackup, parseGuestBackup } from "../lib/guest-backup.ts";
import type { Guest } from "../lib/guest.ts";

const profile: Guest = {
  language: "java", goal: "interviews", experience: "basics", minutes: 25,
  completed: ["binary-search"], solved: ["first-signal"], reviews: {},
  mistakes: { "first-signal": { reason: "Wrong answer", category: "Off-by-one", note: "Try duplicates.", updatedAt: 42 } },
  externalCompleted: [], patternsSolved: [], activity: {}, contestRound: { id: "r", startedAt: 12, solvedAt: {} },
};

test("guest backup round-trips learning progress without serializing a contest round", () => {
  const raw = createGuestBackup(profile);
  assert.equal(raw.includes("contestRound"), false);
  const restored = parseGuestBackup(raw);
  assert.equal(restored?.language, "java");
  assert.deepEqual(restored?.solved, ["first-signal"]);
  assert.equal(restored?.mistakes["first-signal"].note, "Try duplicates.");
});

test("invalid versions, unsafe keys, and malformed review records are rejected", () => {
  assert.equal(parseGuestBackup("{"), null);
  const backup = JSON.parse(createGuestBackup(profile));
  assert.equal(parseGuestBackup(JSON.stringify({ ...backup, version: 2 })), null);
  assert.equal(parseGuestBackup(JSON.stringify({ ...backup, progress: { ...backup.progress, completed: ["__proto__"] } })), null);
  assert.equal(parseGuestBackup(JSON.stringify({ ...backup, progress: { ...backup.progress, reviews: { "binary-search": { dueAt: "soon" } } } })), null);
});

test("import preserves local completions and newer mistakes while taking imported preferences", () => {
  const incoming = parseGuestBackup(createGuestBackup(profile));
  assert.ok(incoming);
  const local = {
    ...profile, language: "c" as const, completed: ["input-output", "binary-search"],
    mistakes: { "first-signal": { ...profile.mistakes["first-signal"], note: "Keep this revision", updatedAt: 50 } },
  };
  const merged = mergeGuestBackup(local, incoming);
  assert.equal(merged.language, "java");
  assert.deepEqual(merged.completed, ["input-output", "binary-search"]);
  assert.equal(merged.mistakes["first-signal"].note, "Keep this revision");
  assert.equal(merged.contestRound, local.contestRound);
});
