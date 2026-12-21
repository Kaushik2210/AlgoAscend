import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("equal-towers walkthrough and judge agree with an independent solution",()=>{
  const id="equal-towers";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[12],"5");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,...heights]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(heights.length,n);
    let best=0;
    function build(i:number,left:number,right:number){
      if(i===n){
        if(left===right)best=Math.max(best,left);
        return;
      }
      build(i+1,left,right);
      build(i+1,left+heights[i],right);
      build(i+1,left,right+heights[i]);
    }
    build(0,0,0);
    assert.equal(Number(expected),best,stdin);
  }
});
