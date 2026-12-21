import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("forced-road-mst walkthrough and judge agree with an independent solution",()=>{
  const id="forced-road-mst";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.rejected,[1]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...data]=stdin.trim().split(/\s+/).map(Number);
    const edges=Array.from({length:m},(_,i)=>data.slice(3*i,3*i+3));
    const answers=edges.map(forced=>{
      const group=Array.from({length:n},(_,i)=>i);
      let cost=0;
      for(const [a,b,w] of [forced,...[...edges].sort((x,y)=>x[2]-y[2])]){
        const from=group[a],to=group[b];
        if(from===to)continue;
        for(let i=0;i<n;i++)if(group[i]===from)group[i]=to;
        cost+=w;
      }
      assert.equal(new Set(group).size,1);
      return cost;
    });
    assert.equal(answers.join(" "),expected.trim(),stdin);
  }
});
