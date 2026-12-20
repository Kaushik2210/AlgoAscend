import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("safest-crossing walkthrough and judge agree with an independent solution",()=>{
  const id="safest-crossing";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.values?.at(-1),"2");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,h,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,h+2*m);
    const dist=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j):number=>i===j?0:Infinity));
    for(let i=h;i<a.length;i+=2)dist[a[i]][a[i+1]]=dist[a[i+1]][a[i]]=1;
    for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)
      dist[i][j]=Math.min(dist[i][j],dist[i][k]+dist[k][j]);
    const safe=dist.map(row=>Math.min(...a.slice(0,h).map(v=>row[v])));
    // Try every simple path in these small connected examples.
    function visit(u:number,path:number[]):number{
      if(u===n-1)return Math.min(...path.map(v=>safe[v]));
      let best=-1;
      for(let v=0;v<n;v++)if(dist[u][v]===1&&!path.includes(v))
        best=Math.max(best,visit(v,[...path,v]));
      return best;
    }
    assert.equal(Number(expected),visit(0,[0]),stdin);
  }
});
