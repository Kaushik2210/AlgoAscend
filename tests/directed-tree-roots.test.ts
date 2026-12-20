import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("directed-tree-roots walkthrough and judge agree with an independent solution",()=>{
  const id="directed-tree-roots";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["1","2","1","3"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,...edges]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(edges.length,2*(n-1));
    // Try each starting town independently and count roads facing its parent.
    const counts=Array.from({length:n},(_,root)=>{
      const seen=new Set([root]);
      let cost=0;
      for(const u of seen){
        for(let i=0;i<edges.length;i+=2){
          const [a,b]=edges.slice(i,i+2);
          if(a===u && !seen.has(b))seen.add(b);
          if(b===u && !seen.has(a)){seen.add(a);cost++;}
        }
      }
      assert.equal(seen.size,n);
      return cost;
    });
    assert.equal(expected.trim(),counts.join(" "),stdin);
  }
});
