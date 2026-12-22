import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("end-multipliers walkthrough and judge agree with an independent solution",()=>{
  const id="end-multipliers";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells.slice(-4),["23","16","32","-15"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...data]=stdin.trim().split(/\s+/).map(Number);
    let best=-Infinity;
    for(let mask=0;mask<(1<<m);mask++){
      let left=0,right=n-1,score=0;
      for(let i=0;i<m;i++){
        const pick=(mask>>i)&1?left++:right--;
        score+=data[pick]*data[n+i];
      }
      best=Math.max(best,score);
    }
    assert.equal(Number(expected),best,stdin);
  }
});
