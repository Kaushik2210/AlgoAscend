import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("virtual-source-mst has a matching judge and independently checked fixtures",()=>{
  const lesson=lessons.find(item=>item.id==="virtual-source-mst");
  assert.ok(lesson);
  assert.equal(lesson.stage,6);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [n,m,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,n+3*m);
    const edges=Array.from({length:n},(_,i)=>[0,i+1,a[i]]);
    for(let i=n;i<a.length;i+=3)edges.push(a.slice(i,i+3));
    // Enumerate every subset of well and pipe purchases in the small fixtures.
    let best=Infinity;
    for(let mask=1;mask<2**edges.length;mask++){
      const selected=edges.filter((_,i)=>mask & (1<<i));
      const seen=new Set([0]);
      for(let j=0;j<n;j++)for(const [u,v] of selected){
        if(seen.has(u))seen.add(v);
        if(seen.has(v))seen.add(u);
      }
      if(seen.size===n+1)best=Math.min(best,selected.reduce((s,e)=>s+e[2],0));
    }
    assert.equal(best,Number(expected),stdin);
  }
});
