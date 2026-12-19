import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("one-mismatch-window walkthrough and judge agree with an independent solution",()=>{
  const id="one-mismatch-window";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells.at(-1),"4");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [a,b]=stdin.trim().split(/\s+/);
    let longest=0;
    for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){
      let errors=0;
      for(let k=0;i+k<a.length && j+k<b.length;k++){
        if(a[i+k]!==b[j+k])errors++;
        if(errors>1)break;
        longest=Math.max(longest,k+1);
      }
    }
    assert.equal(longest,Number(expected),stdin);
  }
});
