import assert from "node:assert/strict";
import test from "node:test";
import { parseTreeCommands, treeFrames } from "../lib/tree-lab.ts";

test("inorder traversal remains sorted after deleting a two-child node", () => {
  const commands = parseTreeCommands("bst","add:5, add:3, add:8, add:6, remove:5, inorder");
  const final = treeFrames("bst",commands).at(-1)!;
  assert.deepEqual(final.levels, [[6],[3,8]]);
  assert.deepEqual(final.visited, [3,6,8]);
});

test("an AVL double rotation and heap removals expose real structure states", () => {
  const avl = treeFrames("avl",parseTreeCommands("avl","add:8, add:3, add:5")).at(-1)!;
  assert.deepEqual(avl.levels,[[5],[3,8]]);
  assert.match(avl.message,/left at 3, right at 8/);
  const heap = treeFrames("heap",parseTreeCommands("heap","add:5, add:3, add:9, add:4, pop")).at(-1)!;
  assert.deepEqual(heap.levels,[[4],[5,9]]);
  assert.match(heap.message,/Removed minimum 3/);
  assert.throws(() => parseTreeCommands("avl","remove:4"));
});
