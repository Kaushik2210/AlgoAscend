import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("tree-eccentricities walkthrough and judge agree with an independent solution",()=>{
  const id="tree-eccentricities";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["3","2","2","3","3"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,...edges]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(edges.length,2*(n-1));
    const dist=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j):number=>i===j?0:Infinity));
    for(let i=0;i<edges.length;i+=2){
      const u=edges[i],v=edges[i+1];
      dist[u][v]=dist[v][u]=1;
    }
    for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)
      dist[i][j]=Math.min(dist[i][j],dist[i][k]+dist[k][j]);
    assert.equal(expected.trim(),dist.map(row=>Math.max(...row)).join(" "),stdin);
  }
});
