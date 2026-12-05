import assert from "node:assert/strict";
import test from "node:test";
import { compareSubarrays, stressSubarrays } from "../lib/practice-workshop.ts";

test("the broken candidate returns an invalid empty result for a negative-only array", () => {
  assert.deepEqual(compareSubarrays([-5,-2,-7], "empty"), { expected:-2, actual:0 });
  assert.deepEqual(compareSubarrays([-5,-2,-7], "nonempty"), { expected:-2, actual:-2 });
});

test("seeded stress runs find repeatable mismatches and compare the fixed candidate", () => {
  const failure = stressSubarrays(15,"empty");
  assert.ok(failure.counterexample);
  assert.deepEqual(stressSubarrays(15,"empty"),failure);
  assert.deepEqual(stressSubarrays(15,"nonempty"),{checked:50,counterexample:null});
});
