import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("incremental-apsp walkthrough and judge agree with an independent solution",()=>{
  const id="incremental-apsp";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["0","2","3","5"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,q,...data]=stdin.trim().split(/\s+/).map(Number);
    const edges:number[][]=[];
    let at=0;
    for(let i=0;i<m;i++,at+=3)edges.push(data.slice(at,at+3));
    const answers=[];
    for(let i=0;i<q;i++,at+=5){
      const [a,b,w,s,t]=data.slice(at,at+5);
      edges.push([a,b,w]);
      const dist=Array(n).fill(Infinity);
      dist[s]=0;
      for(let k=1;k<n;k++){
        for(const [x,y,cost] of edges)dist[y]=Math.min(dist[y],dist[x]+cost);
      }
      answers.push(Number.isFinite(dist[t])?dist[t]:-1);
    }
    assert.equal(answers.join("\n"),expected.trim(),stdin);
  }
});
