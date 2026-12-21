import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("solid-rectangles walkthrough and judge agree with an independent solution",()=>{
  const id="solid-rectangles";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells.at(-1),"13");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [size,width,...rows]=stdin.trim().split(/\s+/);
    const n=Number(size),m=Number(width);
    assert.equal(rows.length,n);
    for(const row of rows)assert.equal(row.length,m);
    let count=0;
    for(let i=0;i<n;i++)for(let j=0;j<m;j++)
      for(let r=i;r<n;r++)for(let c=j;c<m;c++)
        if(rows.slice(i,r+1).every(row=>!row.slice(j,c+1).includes("0")))count++;
    assert.equal(Number(expected),count,stdin);
  }
});
