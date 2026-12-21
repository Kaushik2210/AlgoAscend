import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("optimal-chain-count walkthrough and judge agree with an independent solution",()=>{
  const id="optimal-chain-count";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells.slice(-2),["24","5"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,...d]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(d.length,n+1);
    // Enumerate complete parenthesizations, preserving repeated costs.
    function costs(i:number,j:number):number[]{
      if(i===j)return [0];
      const results:number[]=[];
      for(let k=i;k<j;k++)
        for(const left of costs(i,k))
          for(const right of costs(k+1,j))
            results.push(left+right+d[i]*d[k+1]*d[j+1]);
      return results;
    }
    const choices=costs(0,n-1),best=Math.min(...choices);
    assert.equal(expected.trim(),best+" "+choices.filter(x=>x===best).length,stdin);
  }
});
