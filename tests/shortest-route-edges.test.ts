import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("shortest-route-edges walkthrough and judge agree with an independent solution",()=>{
  const id="shortest-route-edges";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.via,[0,1,2,3]);
  assert.deepEqual(frames.at(-1)?.rejected,[4]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...edges]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(edges.length,3*m);
    let shortest=Infinity;
    const used=new Set<number>();
    function walk(u:number,seen:number[],path:number[],cost:number){
      if(u===n-1){
        if(cost<shortest){used.clear();shortest=cost;}
        if(cost===shortest)for(const e of path)used.add(e);
        return;
      }
      for(let e=0;e<m;e++){
        const [a,b,w]=edges.slice(3*e,3*e+3);
        if(a===u&&!seen.includes(b))walk(b,[...seen,b],[...path,e],cost+w);
      }
    }
    walk(0,[0],[],0);
    assert.equal(expected.trim(),Array.from({length:m},(_,i)=>Number(used.has(i))).join(""),stdin);
  }
});
