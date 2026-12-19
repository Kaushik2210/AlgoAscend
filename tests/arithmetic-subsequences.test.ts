import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("arithmetic-subsequences walkthrough and judge agree with an independent solution",()=>{
  const id="arithmetic-subsequences";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells.at(-1),"3");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,n);
    let count=0;
    for(let mask=1;mask<2**n;mask++){
      const seq=a.filter((_,i)=>mask & (1<<i));
      if(seq.length>=3 && seq.slice(1).every((x,i)=>x-seq[i]===seq[1]-seq[0]))count++;
    }
    assert.equal(count,Number(expected),stdin);
  }
});
