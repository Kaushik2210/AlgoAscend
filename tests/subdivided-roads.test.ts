import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("subdivided-roads walkthrough and judge agree with an independent solution",()=>{
  const id="subdivided-roads";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["0","2","1"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,budget,...e]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(e.length,3*m);
    const adj=Array.from({length:n},():number[]=>[]);
    for(let i=0;i<e.length;i+=3){
      let u=e[i];
      for(let j=0;j<e[i+2];j++){
        const v=adj.length;
        adj.push([u]);
        adj[u].push(v);
        u=v;
      }
      adj[u].push(e[i+1]);
      adj[e[i+1]].push(u);
    }
    const seen=new Set([0]);
    let layer=[0];
    for(let i=0;i<budget&&layer.length;i++){
      const next:number[]=[];
      for(const v of layer.flatMap(u=>adj[u]))if(!seen.has(v)){seen.add(v);next.push(v);}
      layer=next;
    }
    assert.equal(Number(expected),seen.size,stdin);
  }
});
