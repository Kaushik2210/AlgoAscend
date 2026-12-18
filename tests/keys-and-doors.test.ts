import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("keys-and-doors has a matching walkthrough and independently verified cases",()=>{
  const id="keys-and-doors";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values?.at(-1),"4");
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=7);
  for(const {stdin,expected} of fixtures){
    const [n,m,key,...edges]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(edges.length,3*m);
    function distance(from:number,to:number,unlocked:boolean){
      const d=Array.from({length:n},()=>Infinity);
      d[from]=0;
      for(let pass=0;pass<n;pass++)for(let i=0;i<edges.length;i+=3){
        const [u,v,lock]=edges.slice(i,i+3);
        if(lock && !unlocked)continue;
        d[u]=Math.min(d[u],d[v]+1);
        d[v]=Math.min(d[v],d[u]+1);
      }
      return d[to];
    }
    const best=Math.min(distance(0,n-1,false),distance(0,key,false)+distance(key,n-1,true));
    assert.equal(Number.isFinite(best)?best:-1,Number(expected));
  }
});
