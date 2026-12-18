import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("burst-balloons has a matching walkthrough and independently verified cases",()=>{
  const id="burst-balloons";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells,["3","30","35","—","15","30","—","—","5"]);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=7);
  for(const {stdin,expected} of fixtures){
    const [n,...values]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(values.length,n);
    // Simulate each possible first removal against the current neighbors.
    function reward(a:number[]):number{
      return Math.max(0,...a.map((v,i)=>
        (a[i-1]??1)*v*(a[i+1]??1)+reward(a.filter((_,k)=>k!==i))));
    }
    assert.equal(reward(values),Number(expected));
  }
});
