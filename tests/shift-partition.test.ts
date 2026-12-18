import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("shift-partition has a matching walkthrough and independently verified cases",()=>{
  const id="shift-partition";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells.at(-1),"10");
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=7);
  for(const {stdin,expected} of fixtures){
    const [n,days,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,n);
    let best=Infinity;
    for(let cuts=0;cuts<2**(n-1);cuts++){
      let shifts=1, cost=0, peak=0;
      for(let i=0;i<n;i++){
        peak=Math.max(peak,a[i]);
        if(cuts & (1<<i)){cost+=peak;peak=0;shifts++;}
      }
      if(shifts===days)best=Math.min(best,cost+peak);
    }
    assert.equal(best===Infinity?-1:best,Number(expected));
  }
});
