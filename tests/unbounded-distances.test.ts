import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("unbounded-distances walkthrough and judge agree with an independent solution",()=>{
  const id="unbounded-distances";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["0","−∞","−∞","−∞","−∞"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...data]=stdin.trim().split(/\s+/).map(Number);
    const d:number[][]=Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?0:Infinity));
    for(let i=0;i<m;i++){
      const [a,b,w]=data.slice(3*i,3*i+3);
      d[a][b]=Math.min(d[a][b],w);
    }
    for(let k=0;k<n;k++)for(let a=0;a<n;a++)for(let b=0;b<n;b++)
      d[a][b]=Math.min(d[a][b],d[a][k]+d[k][b]);
    const answers=d[0].map((cost,v)=>{
      if(!Number.isFinite(cost))return "X";
      if(d.some((row,u)=>row[u]<0 && Number.isFinite(d[0][u]+row[v])))return "-INF";
      return String(cost);
    });
    assert.equal(answers.join(" "),expected.trim(),stdin);
  }
});
