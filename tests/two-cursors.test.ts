import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("two-cursors walkthrough and judge agree with an independent solution",()=>{
  const id="two-cursors";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells.slice(-4),["30","3","10","23"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const digits=[...stdin.trim()].map(Number);
    function walk(i:number,l:number,r:number):number{
      if(i===digits.length)return 0;
      const x=digits[i];
      return Math.min(Math.abs(l-x)+walk(i+1,x,r),Math.abs(r-x)+walk(i+1,l,x));
    }
    assert.equal(Number(expected),walk(0,0,9),stdin);
  }
});
