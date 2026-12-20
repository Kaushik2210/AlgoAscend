import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("profitable-plans walkthrough and judge agree with an independent solution",()=>{
  const id="profitable-plans";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[11],"2");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,budget,goal,...data]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(data.length,2*n);
    let count=0;
    for(let mask=0;mask<2**n;mask++){
      let cost=0,profit=0;
      for(let i=0;i<n;i++)if(mask & (1<<i)){
        cost+=data[2*i];
        profit+=data[2*i+1];
      }
      if(cost<=budget && profit>=goal)count++;
    }
    assert.equal(Number(expected),count%1000000007,stdin);
  }
});
