import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("unique-spanning-tree walkthrough and judge agree with an independent solution",()=>{
  const id="unique-spanning-tree";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.via,[0,1,3]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,3*m);
    // Enumerate sets of n−1 roads independently of Kruskal.
    let low=Infinity,count=0;
    for(let mask=0;mask<2**m;mask++){
      const chosen=Array.from({length:m},(_,i)=>i).filter(i=>mask & (1<<i));
      if(chosen.length!==n-1)continue;
      const seen=new Set([0]);
      for(const v of seen)for(const i of chosen){
        const [x,y]=a.slice(3*i,3*i+2);
        if(x===v)seen.add(y);
        if(y===v)seen.add(x);
      }
      if(seen.size!==n)continue;
      const cost=chosen.reduce((s,i)=>s+a[3*i+2],0);
      if(cost<low){low=cost;count=0;}
      if(cost===low)count++;
    }
    assert.equal(expected.trim(),count===0?"IMPOSSIBLE":count===1?"UNIQUE":"MULTIPLE",stdin);
  }
});
