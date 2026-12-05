import assert from "node:assert/strict";
import test from "node:test";
import { addPracticeResult, emptyMetrics, recordPracticeHelp } from "../lib/practice-metrics.ts";

test("metrics distinguish first solves, workspace help, language, and old completions",()=>{
  const used = recordPracticeHelp(emptyMetrics,"x",true);
  const first = addPracticeResult(used,"x","python",true,true);
  const again = addPracticeResult(first,"x","java",true,false);
  const second = addPracticeResult(again,"y","java",true,true);
  const wrong = addPracticeResult(second,"z","c",false,false);
  assert.equal(wrong.hints,1);
  assert.deepEqual(wrong.firstSolves,{x:"assisted",y:"independent"});
  assert.deepEqual(wrong.byLanguage,{c:{attempts:1,accepted:0},java:{attempts:2,accepted:2},python:{attempts:1,accepted:1}});
});
