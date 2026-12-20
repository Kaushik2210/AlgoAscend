import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("color-path-score walkthrough and judge agree with an independent solution",()=>{
  const id="color-path-score";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.values?.at(-1),"3");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [size,count,colors,...edges]=stdin.trim().split(/\s+/);
    const n=Number(size);
    assert.equal(colors.length,n);
    assert.equal(edges.length,2*Number(count));
    let cycle=false,answer=0;
    function enumerate(u:number,path:number[]){
      if(path.includes(u)){cycle=true;return;}
      const next=[...path,u];
      answer=Math.max(answer,next.filter(v=>colors[v]===colors[u]).length);
      for(let i=0;i<edges.length;i+=2)
        if(Number(edges[i])===u)enumerate(Number(edges[i+1]),next);
    }
    for(let u=0;u<n;u++)enumerate(u,[]);
    assert.equal(Number(expected),cycle?-1:answer,stdin);
  }
});
