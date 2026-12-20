import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("bounded-distributions walkthrough and judge agree with an independent solution",()=>{
  const id="bounded-distributions";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[15],"5");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,target,...cap]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(cap.length,n);
    function count(i:number,left:number):number{
      if(i===n)return Number(left===0);
      let total=0;
      for(let x=0;x<=Math.min(left,cap[i]);x++)total+=count(i+1,left-x);
      return total;
    }
    assert.equal(Number(expected),count(0,target)%1000000007,stdin);
  }
});
