import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("undirected-girth walkthrough and judge agree with an independent solution",()=>{
  const id="undirected-girth";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.via.length,3);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...pairs]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(pairs.length,2*m);
    const edges=Array.from({length:m},(_,i)=>pairs.slice(2*i,2*i+2));
    // Deleting one edge of a cycle leaves a path between its endpoints.
    let best=Infinity;
    for(const [skip,[start,end]] of edges.entries()){
      const d=Array(n).fill(Infinity);
      d[start]=0;
      for(let k=0;k<n;k++)for(const [e,[a,b]] of edges.entries()){
        if(skip===e)continue;
        d[a]=Math.min(d[a],d[b]+1);
        d[b]=Math.min(d[b],d[a]+1);
      }
      best=Math.min(best,d[end]+1);
    }
    assert.equal(best===Infinity?-1:best,Number(expected),stdin);
  }
});
