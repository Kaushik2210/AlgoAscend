import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("maximum-layers walkthrough and judge agree with an independent solution",()=>{
  const id="maximum-layers";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["2","1","3","3","4"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...data]=stdin.trim().split(/\s+/).map(Number);
    const dist:number[][]=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
    for(let i=0;i<m;i++){
      const a=data[2*i],b=data[2*i+1];
      dist[a][b]=dist[b][a]=1;
    }
    for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)
      dist[i][j]=Math.min(dist[i][j],dist[i][k]+dist[k][j]);
    let total=0;
    const seen=new Set<number>();
    for(let root=0;root<n;root++)if(!seen.has(root)){
      const group=dist[root].flatMap((v,i)=>Number.isFinite(v)?[i]:[]);
      const odd=Array.from({length:m},(_,i)=>data.slice(2*i,2*i+2))
        .some(([a,b])=>Number.isFinite(dist[root][a]) && dist[root][a]===dist[root][b]);
      if(odd){total=-1;break;}
      total+=1+Math.max(...group.map(x=>Math.max(...group.map(y=>dist[x][y]))));
      for(const v of group)seen.add(v);
    }
    assert.equal(Number(expected),total,stdin);
  }
});
