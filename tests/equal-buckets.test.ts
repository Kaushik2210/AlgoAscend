import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("equal-buckets walkthrough and judge agree with an independent solution",()=>{
  const id="equal-buckets";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[15],"0");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,k,...items]=stdin.trim().split(/\s+/).map(Number);
    const target=items.reduce((x,y)=>x+y,0)/k;
    const sums=Array(k).fill(0);
    function assign(i:number):boolean{
      if(i===n)return sums.every(sum=>sum===target);
      const tried=new Set<number>();
      for(let b=0;b<k;b++){
        if(tried.has(sums[b])||sums[b]+items[i]>target)continue;
        tried.add(sums[b]);
        sums[b]+=items[i];
        if(assign(i+1))return true;
        sums[b]-=items[i];
      }
      return false;
    }
    assert.equal(expected.trim(),Number.isInteger(target)&&assign(0)?"YES":"NO",stdin);
  }
});
