import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("tree-pickup walkthrough and judge agree with an independent solution",()=>{
  const id="tree-pickup";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.via,[2]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,r,...data]=stdin.trim().split(/\s+/).map(Number);
    const d:number[][]=Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?0:Infinity));
    const edges=Array.from({length:n-1},(_,i)=>data.slice(n+2*i,n+2*i+2));
    for(const [a,b] of edges)d[a][b]=d[b][a]=1;
    for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)
      d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
    let best=Infinity;
    for(let mask=1;mask<(1<<n);mask++){
      const inside=(i:number)=>Boolean(mask&(1<<i));
      const stops=d.flatMap((_,i)=>inside(i)?[i]:[]);
      const used=edges.filter(([a,b])=>inside(a)&&inside(b)).length;
      if(used!==stops.length-1)continue;
      if(d.every((row,v)=>!data[v]||stops.some(u=>row[u]<=r)))best=Math.min(best,2*used);
    }
    assert.equal(Number(expected),best,stdin);
  }
});
