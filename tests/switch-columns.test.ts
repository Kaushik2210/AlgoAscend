import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("switch-columns walkthrough and judge agree with an independent solution",()=>{
  const id="switch-columns";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells.slice(-3),["7","5","11"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...a]=stdin.trim().split(/\s+/).map(Number);
    function cost(row:number,prev:number):number{
      if(row===n)return 0;
      let ans=Infinity;
      for(let j=0;j<m;j++)if(j!==prev){
        ans=Math.min(ans,a[row*m+j]+cost(row+1,j));
      }
      return ans;
    }
    assert.equal(Number(expected),cost(0,-1),stdin);
  }
});
