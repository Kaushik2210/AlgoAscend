import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("egg-drop-coverage has a matching judge and independently checked fixtures",()=>{
  const lesson=lessons.find(item=>item.id==="egg-drop-coverage");
  assert.ok(lesson);
  assert.equal(lesson.stage,9);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [eggs,floors]=stdin.trim().split(/\s+/).map(Number);
    // After m trials, at most sum(C(m,i), 1 <= i <= eggs) floors are covered.
    function covered(m:number){
      let count=0,choose=1;
      for(let i=1;i<=Math.min(m,eggs);i++){
        choose=choose*(m-i+1)/i;
        count+=choose;
      }
      return count;
    }
    const moves=Number(expected);
    assert.ok(covered(moves)>=floors,stdin);
    assert.ok(moves===0 ? floors===0 : covered(moves-1)<floors,stdin);
  }
});
