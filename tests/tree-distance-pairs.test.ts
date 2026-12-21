import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("tree-distance-pairs walkthrough and judge agree with an independent solution",()=>{
  const id="tree-distance-pairs";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.map(frame=>frame.values?.[0]),["0","1","1","4"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,k,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,2*(n-1));
    const adj=Array.from({length:n},():number[]=>[]);
    for(let i=0;i<a.length;i+=2){
      adj[a[i]].push(a[i+1]);
      adj[a[i+1]].push(a[i]);
    }
    let total=0;
    for(let source=0;source<n;source++){
      const queue=[source],d=Array<number>(n).fill(-1);
      d[source]=0;
      for(const u of queue)for(const v of adj[u])if(d[v]<0){
        d[v]=d[u]+1;
        queue.push(v);
        if(v>source&&d[v]===k)total++;
      }
    }
    assert.equal(Number(expected),total,stdin);
  }
});
