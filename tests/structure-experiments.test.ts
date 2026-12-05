import assert from "node:assert/strict";
import test from "node:test";
import { runStructure, structureOperations } from "../lib/structure-experiments.ts";

test("stacks and queues select opposite ends and keep earlier frames immutable", () => {
  const operations = structureOperations("add:4, add:8, peek, remove");
  const stack = runStructure("stack", operations);
  const queue = runStructure("queue", operations);
  assert.match(stack.at(-2)!.message, /8/);
  assert.match(queue.at(-2)!.message, /4/);
  assert.deepEqual(stack.at(-1)!.values, [4]);
  assert.deepEqual(queue.at(-1)!.values, [8]);
  assert.deepEqual(stack[2].values, [4,8]);
});

test("the linked list handles empty operations and updates its head", () => {
  const steps = runStructure("linked", structureOperations("remove, add:3, add:-1, remove, peek"));
  assert.match(steps[1].message, /empty/i);
  assert.deepEqual(steps[3].values, [-1,3]);
  assert.deepEqual(steps.at(-1)!.values, [3]);
  assert.throws(() => structureOperations("push:8"));
  assert.throws(() => structureOperations("add:1000"));
});
