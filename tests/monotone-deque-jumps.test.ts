import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("monotone-deque-jumps has a matching judge and independently checked fixtures",()=>{
  const lesson=lessons.find(item=>item.id==="monotone-deque-jumps");
  assert.ok(lesson);
  assert.equal(lesson.stage,9);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [n,k,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,n);
    const dp=[a[0]];
    for(let i=1;i<n;i++)dp.push(a[i]+Math.max(...dp.slice(Math.max(0,i-k))));
    assert.equal(dp[n-1],Number(expected),stdin);
  }
});
