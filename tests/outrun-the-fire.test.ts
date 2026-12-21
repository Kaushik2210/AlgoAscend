import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("outrun-the-fire walkthrough and judge agree with an independent solution",()=>{
  const id="outrun-the-fire";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.values?.[4],"2");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,k,...data]=stdin.trim().split(/\s+/).map(Number);
    const fire=new Set(data.slice(0,k));
    let walkers=new Set(fire.has(0)?[]:[0]);
    const roads=Array.from({length:m},(_,i)=>data.slice(k+3*i,k+3*i+3));
    let answer=-1;
    for(let minute=1;minute<n;minute++){
      const burning=new Set(fire);
      const old=walkers;
      walkers=new Set();
      for(const [u,v,shield] of roads){
        if(!shield && burning.has(u))fire.add(v);
        if(!shield && burning.has(v))fire.add(u);
        if(old.has(u))walkers.add(v);
        if(old.has(v))walkers.add(u);
      }
      for(const v of fire)walkers.delete(v);
      if(walkers.has(n-1)){answer=minute;break;}
    }
    assert.equal(Number(expected),answer,stdin);
  }
});
