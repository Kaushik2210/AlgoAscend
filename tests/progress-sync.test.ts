import assert from "node:assert/strict";
import test from "node:test";
import { applyProgressEdits, emptyProgress, progressChanged } from "../lib/progress-sync.ts";

test("sync combines completions and keeps untouched settings from another device", () => {
  const last = { ...emptyProgress, externalCompleted: ["leetcode-binary-search"] };
  const remote = { ...last, language: "java" as const, completed: ["binary-search"], externalCompleted: [...last.externalCompleted, "atcoder-practice"] };
  const local = { ...last, minutes: 25, completed: ["input-output"], externalCompleted: [] };
  const next = applyProgressEdits(remote, last, local);
  assert.deepEqual(next.completed, ["binary-search", "input-output"]);
  assert.deepEqual(next.externalCompleted, ["atcoder-practice"]);
  assert.equal(next.language, "java");
  assert.equal(next.minutes, 25);
  assert.deepEqual(applyProgressEdits(next, last, local), next);
});

test("sync preserves edits made during an upload without reverting remotely changed settings", () => {
  const sent = { ...emptyProgress, language: "java" as const };
  const received = { ...sent, minutes: 60, solved: ["signal-sum"] };
  const pending = { ...sent, completed: ["binary-search"] };
  const rebased = applyProgressEdits(received, sent, pending);
  assert.equal(rebased.minutes, 60);
  assert.deepEqual(rebased.completed, ["binary-search"]);
  assert.deepEqual(rebased.solved, ["signal-sum"]);
  assert.equal(progressChanged(received, rebased), true);
  assert.equal(progressChanged(received, { ...received, reviews: {} }), false);
});
