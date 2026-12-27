import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("cancel-broadcast walkthrough and judge agree with an independent solution",()=>{
  const id="cancel-broadcast";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.focus,["3"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,k,...data]=stdin.trim().split(/\s+/).map(Number);
    const adj:number[][]=Array.from({length:n},()=>[]);
    const sources=data.slice(0,k);
    for(let i=0;i<m;i++){
      const a=data[k+2*i],b=data[k+2*i+1];
      adj[a].push(b);
      adj[b].push(a);
    }
    let best=Infinity,choice=-1;
    for(const candidate of [...sources].sort((a,b)=>a-b)){
      const q=sources.filter(v=>v!==candidate),seen=new Set(q);
      for(const u of q)for(const v of adj[u])if(!seen.has(v)){
        seen.add(v);
        q.push(v);
      }
      if(seen.size<best){best=seen.size;choice=candidate;}
    }
    assert.equal(Number(expected),choice,stdin);
  }
});
