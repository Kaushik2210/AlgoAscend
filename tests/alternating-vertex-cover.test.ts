import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("alternating-vertex-cover walkthrough and judge agree with an independent solution",()=>{
  const id="alternating-vertex-cover";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.focus,["L2","R0"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [l,r,m,k,...e]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(e.length,2*(m+k));
    // Exhaust all covers. The alternating construction picks the largest
    // possible left side and the smallest right side among minimum covers.
    let best=Infinity,possibleLeft=0,requiredRight=0;
    for(let mask=0;mask<2**(l+r);mask++){
      const count=mask.toString(2).split("1").length-1;
      let valid=true;
      for(let j=0;j<2*m;j+=2)
        if(!(mask & ((1<<e[j]) | (1<<(l+e[j+1])))))valid=false;
      if(!valid||count>best)continue;
      if(count<best){best=count;possibleLeft=0;requiredRight=mask;}
      possibleLeft|=mask;
      requiredRight&=mask;
    }
    assert.equal(k,best);
    const bits=Array.from({length:l+r},(_,i)=>Number(Boolean((i<l?possibleLeft:requiredRight)&(1<<i))));
    assert.equal(expected.trim(),bits.slice(0,l).join("")+" "+bits.slice(l).join(""),stdin);
  }
});
