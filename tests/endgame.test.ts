import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("optimal-endgame-dp has a matching judge and independently checked fixtures",()=>{
  const lesson=lessons.find(item=>item.id==="optimal-endgame-dp");
  assert.ok(lesson);
  assert.equal(lesson.stage,9);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [n,...cards]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(cards.length,n);
    // Score for player one under alternating maximizing and minimizing turns.
    function score(left:number,right:number,turn:number):number{
      if(left>right)return 0;
      const a=turn*cards[left]+score(left+1,right,-turn);
      const b=turn*cards[right]+score(left,right-1,-turn);
      return turn===1?Math.max(a,b):Math.min(a,b);
    }
    assert.equal(score(0,n-1,1),Number(expected),stdin);
  }
});
