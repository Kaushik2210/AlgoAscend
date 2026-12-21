import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("nonempty-dot-product walkthrough and judge agree with an independent solution",()=>{
  const id="nonempty-dot-product";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[8],"18");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...values]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(values.length,n+m);
    const choices=(a:number[])=>Array.from({length:2**a.length-1},(_,i)=>a.filter((_,j)=>(i+1)&(1<<j)));
    const right=choices(values.slice(n));
    let best=-Infinity;
    for(const a of choices(values.slice(0,n)))for(const b of right)
      if(a.length===b.length)best=Math.max(best,a.reduce((sum,x,i)=>sum+x*b[i],0));
    assert.equal(Number(expected),best,stdin);
  }
});
