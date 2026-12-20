import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("exact-color-runs walkthrough and judge agree with an independent solution",()=>{
  const id="exact-color-runs";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[15],"5");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,k,...prices]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(prices.length,2*n);
    let best=Infinity;
    for(let mask=0;mask<2**n;mask++){
      let runs=0,cost=0,prev=-1;
      for(let i=0;i<n;i++){
        const color=(mask>>i)&1;
        if(prev!==color)runs++;
        cost+=prices[2*i+color];
        prev=color;
      }
      if(runs===k)best=Math.min(best,cost);
    }
    assert.equal(Number(expected),best,stdin);
  }
});
