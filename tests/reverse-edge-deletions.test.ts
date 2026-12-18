import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("reverse-edge-deletions has a matching walkthrough and independently verified cases",()=>{
  const id="reverse-edge-deletions";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.map(f=>f.count),[1,2,3,4]);
  assert.deepEqual(frames.map(f=>new Set(f.values).size),[3,2,1,1]);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=7);
  for(const {stdin,expected} of fixtures){
    const [n,m,q,...data]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(data.length,2*m+q);
    const removed=new Set<number>();
    const counts=data.slice(2*m).map(edge=>{
      assert.ok(edge>=0 && edge<m && !removed.has(edge));
      removed.add(edge);
      const groups=Array.from({length:n},(_,i)=>i);
      for(let e=0;e<m;e++)if(!removed.has(e)){
        const a=groups[data[2*e]], b=groups[data[2*e+1]];
        for(let j=0;j<n;j++)if(groups[j]===b)groups[j]=a;
      }
      return new Set(groups).size;
    });
    assert.equal(counts.join(" "),expected.trim());
  }
});
