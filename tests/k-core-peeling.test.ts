import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("k-core-peeling walkthrough and judge agree with an independent solution",()=>{
  const id="k-core-peeling";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["2","2","2","—","—"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,k,...edges]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(edges.length,2*m);
    // Exhaust every candidate vertex set and check its induced degrees.
    let largest=0;
    for(let mask=0;mask<2**n;mask++){
      const degree=Array<number>(n).fill(0);
      const has=(v:number)=>Boolean(mask & (1<<v));
      for(let i=0;i<edges.length;i+=2){
        const u=edges[i],v=edges[i+1];
        if(has(u)&&has(v)){degree[u]++;degree[v]++;}
      }
      const inside=degree.filter((_,v)=>has(v));
      if(inside.every(d=>d>=k))largest=Math.max(largest,inside.length);
    }
    assert.equal(Number(expected),largest,stdin);
  }
});
