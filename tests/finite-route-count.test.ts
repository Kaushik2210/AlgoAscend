import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("finite-route-count walkthrough and judge agree with an independent solution",()=>{
  const id="finite-route-count";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.values?.at(-1),"2");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...edges]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(edges.length,2*m);
    // A walk with n or more edges repeats a vertex. A relevant cycle
    // gives a walk of length n to 2n−1 by repeating it as needed.
    let row=Array<number>(n).fill(0),total=0,infinite=false;
    row[0]=1;
    for(let length=1;length<2*n;length++){
      const next=Array<number>(n).fill(0);
      for(let i=0;i<edges.length;i+=2)next[edges[i+1]]+=row[edges[i]];
      row=next;
      if(length>=n && row[n-1])infinite=true;
      total+=row[n-1];
    }
    assert.equal(expected.trim(),infinite?"INFINITE":String(total%1000000007),stdin);
  }
});
