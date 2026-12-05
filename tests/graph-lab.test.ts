import assert from "node:assert/strict";
import test from "node:test";
import { parseLabGraph, graphLabFrames } from "../lib/graph-lab.ts";

const graph = parseLabGraph("5", "0-1:2, 0-2:8, 1-2:3, 2-3:1", "0");
test("graph traces expose traversal order, relaxations, and a spanning forest", () => {
  assert.deepEqual(graphLabFrames("bfs", graph).at(-1)?.order,[0,1,2,3]);
  assert.deepEqual(graphLabFrames("dfs", graph).at(-1)?.order,[0,1,2,3]);
  assert.deepEqual(graphLabFrames("shortest", graph).at(-1)?.scores,[0,2,5,6,null]);
  const forest = graphLabFrames("spanning", graph).at(-1);
  assert.equal(forest?.total, 6);
  assert.equal(forest?.selected.length, 3);
  assert.match(forest!.message,/forest/);
});

test("graph bounds protect every visualized frame, and zero-weight edges are valid", () => {
  assert.throws(() => parseLabGraph("3", "0-3:2", "0"));
  assert.throws(() => parseLabGraph("3", "0-2:-1", "0"));
  assert.deepEqual(graphLabFrames("shortest", parseLabGraph("2", "0-1:0", "1")).at(-1)?.scores,[0,0]);
});
