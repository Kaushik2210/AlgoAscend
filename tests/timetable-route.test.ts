import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("timetable-route has a timed prompt and independently verified answers",()=>{
  const lesson=lessons.find(item=>item.id==="timetable-route");
  assert.ok(lesson);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [n,m,...data]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(data.length,m*4);
    // Earliest arrival can use a simple path since a traveler may wait.
    function arrive(u:number,time:number,seen:number[]):number{
      if(u===n-1)return time;
      let best=Infinity;
      for(let i=0;i<data.length;i+=4){
        const [a,b,period,duration]=data.slice(i,i+4);
        if(a!==u || seen.includes(b))continue;
        let leave=time;
        while(leave%period!==0)leave++;
        best=Math.min(best,arrive(b,leave+duration,[...seen,b]));
      }
      return best;
    }
    const answer=arrive(0,0,[0]);
    assert.equal(Number.isFinite(answer)?answer:-1,Number(expected),stdin);
  }
});
