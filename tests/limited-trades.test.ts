import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("limited-trades walkthrough and judge agree with an independent solution",()=>{
  const id="limited-trades";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells.at(-1),"9");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,k,...p]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(p.length,n);
    function earn(start:number,left:number):number{
      if(!left)return 0;
      let best=0;
      for(let buy=start;buy<n;buy++)for(let sell=buy+1;sell<n;sell++)
        best=Math.max(best,p[sell]-p[buy]+earn(sell+1,left-1));
      return best;
    }
    assert.equal(earn(0,k),Number(expected),stdin);
  }
});
