import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("dag-path-cover walkthrough and judge agree with an independent solution",()=>{
  const id="dag-path-cover";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.via,[1,2]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...pairs]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(pairs.length,2*m);
    const edges=Array.from({length:m},(_,i)=>pairs.slice(2*i,2*i+2));
    // Enumerate vertex sets forming paths, then partition the graph.
    const paths=new Set<number>();
    function extend(u:number,mask:number){
      paths.add(mask);
      for(const [x,v] of edges)if(x===u && !(mask & (1<<v)))extend(v,mask | (1<<v));
    }
    for(let i=0;i<n;i++)extend(i,1<<i);
    const dp=[0];
    for(let mask=1;mask<1<<n;mask++){
      dp[mask]=n;
      for(const p of paths)if((mask&p)===p)dp[mask]=Math.min(dp[mask],1+dp[mask^p]);
    }
    assert.equal(dp.at(-1),Number(expected),stdin);
  }
});
