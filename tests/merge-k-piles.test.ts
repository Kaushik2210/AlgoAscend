import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("merge-k-piles walkthrough and judge agree with an independent solution",()=>{
  const id="merge-k-piles";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[11],"25");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [,k,...weights]=stdin.trim().split(/\s+/).map(Number);
    function cost(piles:number[]):number{
      if(piles.length===1)return 0;
      let best=Infinity;
      for(let i=0;i+k<=piles.length;i++){
        const sum=piles.slice(i,i+k).reduce((x,y)=>x+y,0);
        best=Math.min(best,sum+cost([...piles.slice(0,i),sum,...piles.slice(i+k)]));
      }
      return best;
    }
    const ans=cost(weights);
    assert.equal(Number(expected),Number.isFinite(ans)?ans:-1,stdin);
  }
});
