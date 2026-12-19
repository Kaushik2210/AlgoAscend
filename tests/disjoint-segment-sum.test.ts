import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("disjoint-segment-sum walkthrough and judge agree with an independent solution",()=>{
  const id="disjoint-segment-sum";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells.at(-1),"12");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,k,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,n);
    // A selected subset with r runs can be split into k adjacent or separated
    // nonempty segments exactly when r ≤ k ≤ number of selected positions.
    let best=-Infinity;
    for(let mask=1;mask<2**n;mask++){
      let runs=0,size=0,sum=0;
      for(let i=0;i<n;i++)if(mask & (1<<i)){
        if(i===0 || !(mask & (1<<(i-1))))runs++;
        size++;
        sum+=a[i];
      }
      if(runs<=k && k<=size)best=Math.max(best,sum);
    }
    assert.equal(Number(expected),best,stdin);
  }
});
