import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("minimum-start-energy has a timed prompt and independently verified answers",()=>{
  const lesson=lessons.find(item=>item.id==="minimum-start-energy");
  assert.ok(lesson);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [r,c,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,r*c);
    // Enumerate full routes, then compensate for the worst prefix deficit.
    function need(i:number,j:number,sum:number,low:number):number{
      sum+=a[i*c+j];
      low=Math.min(low,sum);
      if(i===r-1 && j===c-1)return 1-low;
      return Math.min(i+1<r?need(i+1,j,sum,low):Infinity,j+1<c?need(i,j+1,sum,low):Infinity);
    }
    assert.equal(need(0,0,0,0),Number(expected),stdin);
  }
});
