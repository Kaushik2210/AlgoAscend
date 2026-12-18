import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("subsequence-embeddings has a timed prompt and independently verified answers",()=>{
  const lesson=lessons.find(item=>item.id==="subsequence-embeddings");
  assert.ok(lesson);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [s,t]=stdin.trim().split(/\s+/);
    if(s.length>15){
      assert.equal(new Set(s+t).size,1);
      let count=1n;
      for(let i=1;i<=t.length;i++)count=count*BigInt(s.length-i+1)/BigInt(i);
      assert.equal(String(count),expected.trim());
      continue;
    }
    let count=0;
    for(let mask=0;mask<2**s.length;mask++){
      const chosen=[...s].filter((_,i)=>mask & (1<<i)).join("");
      if(chosen===t)count++;
    }
    assert.equal(count,Number(expected),stdin);
  }
});
