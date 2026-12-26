import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("downhill-routes walkthrough and judge agree with an independent solution",()=>{
  const id="downhill-routes";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["3","2","1","1"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...data]=stdin.trim().split(/\s+/).map(Number);
    const cost=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
    const adj:number[][]=Array.from({length:n},()=>[]);
    for(let i=0;i<m;i++){
      const [u,v,w]=data.slice(3*i,3*i+3);
      cost[u][v]=cost[v][u]=w;
      adj[u].push(v);
      adj[v].push(u);
    }
    for(let k=0;k<n;k++)for(let u=0;u<n;u++)for(let v=0;v<n;v++){
      cost[u][v]=Math.min(cost[u][v],cost[u][k]+cost[k][v]);
    }
    function count(u:number):number{
      if(u===n-1)return 1;
      let paths=0;
      for(const v of adj[u])if(cost[v][n-1]<cost[u][n-1])paths+=count(v);
      return paths%1000000007;
    }
    assert.equal(Number(expected),count(0),stdin);
  }
});
