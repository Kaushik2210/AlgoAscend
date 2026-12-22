import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("retrograde-games walkthrough and judge agree with an independent solution",()=>{
  const id="retrograde-games";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["D","W","L","D","D"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...data]=stdin.trim().split(/\s+/).map(Number);
    const adj:number[][]=Array.from({length:n},()=>[]);
    for(let i=0;i<m;i++)adj[data[2*i]].push(data[2*i+1]);
    let outcomes:string[]=Array(n).fill("D");
    for(let t=0;t<=n;t++){
      outcomes=adj.map(next=>next.some(v=>outcomes[v]==="L")?"W":
        next.every(v=>outcomes[v]==="W")?"L":"D");
    }
    assert.equal(outcomes.join(""),expected.trim(),stdin);
  }
});
