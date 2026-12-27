import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("row-mask-gardens walkthrough and judge agree with an independent solution",()=>{
  const id="row-mask-gardens";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells.slice(-3),["5","3","0"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [dims,...rows]=stdin.trim().split("\n");
    const [n,m]=dims.split(" ").map(Number);
    const free=rows.join("");
    let ways=0;
    for(let set=0;set<(1<<(n*m));set++){
      let legal=true;
      for(let p=0;p<n*m;p++)if((set>>p)&1){
        if(free[p]==="#" || (p>=m && ((set>>(p-m))&1)) ||
          (p%m && ((set>>(p-1))&1)))legal=false;
      }
      if(legal)ways++;
    }
    assert.equal(Number(expected),ways%1000000007,stdin);
  }
});
