import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("palindrome-cut-budget has a matching judge and independently checked fixtures",()=>{
  const lesson=lessons.find(item=>item.id==="palindrome-cut-budget");
  assert.ok(lesson);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const s=stdin.trim();
    // Enumerate cut sets and check each piece directly.
    let best=s.length;
    for(let mask=0;mask<2**(s.length-1);mask++){
      const pieces:string[]=[];
      let left=0;
      for(let i=1;i<s.length;i++)if(mask & (1<<(i-1))){
        pieces.push(s.slice(left,i));
        left=i;
      }
      pieces.push(s.slice(left));
      if(pieces.every(p=>[...p].reverse().join("")===p))best=Math.min(best,pieces.length-1);
    }
    assert.equal(best,Number(expected),stdin);
  }
});

test("target-sign-count has a matching judge and independently checked fixtures",()=>{
  const lesson=lessons.find(item=>item.id==="target-sign-count");
  assert.ok(lesson);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [n,target,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(n,a.length);
    // Count masks on nonzero entries, then restore the independent zero choices.
    const positive=a.filter(Boolean);
    let ways=0;
    for(let mask=0;mask<2**positive.length;mask++){
      const sum=positive.reduce((s,v,i)=>s+((mask & (1<<i))?v:-v),0);
      if(sum===target)ways++;
    }
    assert.equal(ways*2**(n-positive.length),Number(expected),stdin);
  }
});
