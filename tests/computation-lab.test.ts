import assert from "node:assert/strict";
import test from "node:test";
import { computationFrames } from "../lib/computation-lab.ts";

test("recursive returns, backtracking matches, and table answers come from the chosen input",()=>{
  assert.match(computationFrames("recursion",[],"6").at(-1)!.message,/returns 8/);
  assert.match(computationFrames("backtracking",[0,-2,2],"0").at(-1)!.message,/subsets: 4/);
  assert.match(computationFrames("dp",[1,3,4],"6").at(-1)!.message,/2 coins/);
  assert.match(computationFrames("dp",[4,6],"7").at(-1)!.message,/cannot be made/);
  assert.throws(()=>computationFrames("dp",[0,1],"7"));
});
