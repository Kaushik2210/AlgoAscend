import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("prize-walk walkthrough and judge agree with an independent solution",()=>{
  const id="prize-walk";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["5","4","8","0"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,budget,...data]=stdin.trim().split(/\s+/).map(Number);
    const adj:[number,number][][]=Array.from({length:n},()=>[]);
    for(let i=0;i<m;i++){
      const [a,b,w]=data.slice(n+3*i,n+3*i+3);
      adj[a].push([b,w]);
      adj[b].push([a,w]);
    }
    let best=0;
    const seen=new Set<string>();
    function walk(u:number,remaining:number,mask:number,score:number){
      const key=[u,remaining,mask].join(",");
      if(seen.has(key))return;
      seen.add(key);
      if(u===0)best=Math.max(best,score);
      for(const [v,w] of adj[u]){
        if(w<=remaining)walk(v,remaining-w,mask|(1<<v),score+((mask>>v)&1?0:data[v]));
      }
    }
    walk(0,budget,1,data[0]);
    assert.equal(Number(expected),best,stdin);
  }
});
