import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("second-distinct-walk has a matching judge and independently checked fixtures",()=>{
  const lesson=lessons.find(item=>item.id==="second-distinct-walk");
  assert.ok(lesson);
  assert.equal(lesson.stage,6);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [n,m,...edges]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(edges.length,m*3);
    // Walks that reach their second distinct cost need at most 2n edges.
    // Each vertex on an optimal walk can occur at most twice.
    let prev=Array.from({length:n},()=>new Set<number>());
    prev[0].add(0);
    const total=new Set(prev[n-1]);
    for(let step=1;step<=2*n;step++){
      const next=Array.from({length:n},()=>new Set<number>());
      for(let i=0;i<edges.length;i+=3){
        const [u,v,w]=edges.slice(i,i+3);
        for(const d of prev[u])next[v].add(d+w);
      }
      for(const d of next[n-1])total.add(d);
      prev=next;
    }
    assert.equal([...total].sort((a,b)=>a-b)[1]??-1,Number(expected),stdin);
  }
});
