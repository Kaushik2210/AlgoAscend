import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("optimal-search-tree has a matching walkthrough and independently verified cases",()=>{
  const id="optimal-search-tree";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells,["4","8","20","—","2","10","—","—","6"]);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=7);
  for(const {stdin,expected} of fixtures){
    const [n,...freq]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(freq.length,n);
    // Charge each key at its actual depth in every possible ordered tree.
    function cost(lo:number,hi:number,depth:number):number{
      if(lo>=hi)return 0;
      let best=Infinity;
      for(let i=lo;i<hi;i++)
        best=Math.min(best,depth*freq[i]+cost(lo,i,depth+1)+cost(i+1,hi,depth+1));
      return best;
    }
    assert.equal(cost(0,n,1),Number(expected));
  }
});
