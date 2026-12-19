import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("route-before-deadline walkthrough and judge agree with an independent solution",()=>{
  const id="route-before-deadline";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.values?.at(-1),"7");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,limit,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,4*m);
    // Nonnegative prices and positive durations allow a simple optimal route.
    let cheapest=Infinity;
    function search(u:number,time:number,cost:number,path:number[]){
      if(u===n-1)cheapest=Math.min(cheapest,cost);
      for(let i=0;i<a.length;i+=4){
        const [from,to,duration,fee]=a.slice(i,i+4);
        if(from===u && !path.includes(to) && time+duration<=limit)
          search(to,time+duration,cost+fee,[...path,to]);
      }
    }
    search(0,0,0,[0]);
    assert.equal(Number(expected),Number.isFinite(cheapest)?cheapest:-1,stdin);
  }
});
