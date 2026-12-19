import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("bus-transfers walkthrough and judge agree with an independent solution",()=>{
  const id="bus-transfers";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["1","2","3","3"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,start,goal,...a]=stdin.trim().split(/\s+/).map(Number);
    let offset=0;
    const routes=Array.from({length:n},()=>{
      const len=a[offset++];
      const stops=a.slice(offset,offset+len);
      offset+=len;
      return stops;
    });
    assert.equal(offset,a.length);
    let reached=new Set([start]),buses=0;
    while(!reached.has(goal) && buses<n){
      const next=new Set(reached);
      for(const route of routes)if(route.some(stop=>reached.has(stop)))
        for(const stop of route)next.add(stop);
      reached=next;
      buses++;
    }
    assert.equal(Number(expected),reached.has(goal)?buses:-1,stdin);
  }
});
