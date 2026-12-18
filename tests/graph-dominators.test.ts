import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("graph-dominators has a matching walkthrough and independently verified cases",()=>{
  const id="graph-dominators";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["1","2","2","2","3"]);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=7);
  for(const {stdin,expected} of fixtures){
    const [n,m,...edges]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(edges.length,2*m);
    // Removing a dominator makes the destination unreachable.
    function reach(blocked:number){
      const seen=new Set(blocked===0?[]:[0]);
      for(const v of seen)for(let i=0;i<edges.length;i+=2)
        if(edges[i]===v && edges[i+1]!==blocked)seen.add(edges[i+1]);
      return seen;
    }
    const vertices=[...reach(-1)].sort((a,b)=>a-b);
    assert.equal(vertices.length,n);
    assert.equal(vertices.filter(v=>!reach(v).has(n-1)).join(" "),expected.trim());
  }
});
