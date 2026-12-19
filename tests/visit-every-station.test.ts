import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("visit-every-station walkthrough and judge agree with an independent solution",()=>{
  const id="visit-every-station";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["1","1","1","1"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...pairs]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(pairs.length,2*m);
    const edges=Array.from({length:m},(_,i)=>pairs.slice(2*i,2*i+2));
    // Try visit orders using all-pairs distances between consecutive stops.
    const d=Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?0:Infinity));
    for(const [a,b] of edges)d[a][b]=d[b][a]=1;
    for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)
      d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
    function tour(u:number,rest:number[]):number{
      if(!rest.length)return 0;
      return Math.min(...rest.map(v=>d[u][v]+tour(v,rest.filter(x=>x!==v))));
    }
    const length=tour(0,Array.from({length:n-1},(_,i)=>i+1));
    assert.equal(length===Infinity?-1:length,Number(expected),stdin);
  }
});
