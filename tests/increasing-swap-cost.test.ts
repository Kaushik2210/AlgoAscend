import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("increasing-swap-cost walkthrough and judge agree with an independent solution",()=>{
  const id="increasing-swap-cost";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells.slice(-1),["1"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,...data]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(data.length,3*n);
    let best=Infinity;
    for(let mask=0;mask<2**n;mask++){
      let prevA=-Infinity,prevB=-Infinity,cost=0;
      for(let i=0;i<n;i++){
        const swap=Boolean(mask & (1<<i));
        const a=data[3*i+Number(swap)],b=data[3*i+Number(!swap)];
        if(a<=prevA||b<=prevB){cost=Infinity;break;}
        if(swap)cost+=data[3*i+2];
        prevA=a;
        prevB=b;
      }
      best=Math.min(best,cost);
    }
    assert.equal(Number(expected),Number.isFinite(best)?best:-1,stdin);
  }
});
