import assert from "node:assert/strict";
import test from "node:test";
import { segmentFrames, trieFrames } from "../lib/index-experiments.ts";

test("word endings and prefix counts differ, and repeating an insertion is idempotent", () => {
  const frames = trieFrames("add:cat, add:car, add:car, has:ca, prefix:ca");
  assert.equal(frames.at(-2)?.message,"ca is absent.");
  assert.equal(frames.at(-1)?.message,"2 words begin with ca.");
});
test("range minima reflect point updates and ignore padding", () => {
  const frames = segmentFrames([4,-2,3],"min:0:3, set:1:5, min:1:3");
  assert.equal(frames[1].message,"Minimum in [0, 3) is -2.");
  assert.equal(frames.at(-1)?.message,"Minimum in [1, 3) is 3.");
  assert.throws(() => segmentFrames([8],"min:0:2"));
});
