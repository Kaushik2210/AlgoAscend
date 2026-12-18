import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("shared-delivery-route has a matching walkthrough and independently verified cases",()=>{
  const id="shared-delivery-route";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.filter(f=>f.reverse).length,1);
  assert.deepEqual(frames.at(-1)?.via,[0,1,2]);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=7);
  for(const {stdin,expected} of fixtures){
    const [n,m,...edges]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(edges.length,3*m);
    // Enumerate purchased edge sets that connect both depots to the goal.
    let min=Infinity;
    for(let mask=0;mask<2**m;mask++){
      const seen=new Set([n-1]);
      let cost=0;
      for(let i=0;i<m;i++)if(mask & (1<<i))cost+=edges[3*i+2];
      for(const v of seen)for(let i=0;i<m;i++)
        if((mask & (1<<i)) && edges[3*i+1]===v)seen.add(edges[3*i]);
      if(seen.has(0) && seen.has(1))min=Math.min(min,cost);
    }
    assert.equal(min===Infinity?-1:min,Number(expected));
  }
});
