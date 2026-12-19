import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("line-break-cost walkthrough and judge agree with an independent solution",()=>{
  const id="line-break-cost";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[0],"10");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,width,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,n);
    let best=Infinity;
    for(let mask=0;mask<2**(n-1);mask++){
      let used=0,cost=0;
      for(let i=0;i<n;i++){
        used+=a[i]+(used?1:0);
        if(used>width){cost=Infinity;break;}
        if(mask & (1<<i)){cost+=(width-used)**2;used=0;}
      }
      best=Math.min(best,cost);
    }
    assert.equal(Number(expected),best,stdin);
  }
});
