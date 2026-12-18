import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("ticket-itinerary has a timed prompt and independently verified answers",()=>{
  const lesson=lessons.find(item=>item.id==="ticket-itinerary");
  assert.ok(lesson);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [n,m,...pairs]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(pairs.length,2*m);
    const tickets=Array.from({length:m},(_,i)=>pairs.slice(2*i,2*i+2));
    const trips:number[][]=[];
    function travel(path:number[],used:number){
      if(path.length===m+1){trips.push(path);return;}
      for(const [i,[u,v]] of tickets.entries()){
        assert.ok(v<n);
        if((used & (1<<i)) || path[path.length-1]!==u)continue;
        travel([...path,v],used | (1<<i));
      }
    }
    travel([0],0);
    trips.sort((a,b)=>{
      for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];
      return 0;
    });
    assert.ok(trips.length>0);
    assert.equal(trips[0].join(" "),expected.trim(),stdin);
  }
});
