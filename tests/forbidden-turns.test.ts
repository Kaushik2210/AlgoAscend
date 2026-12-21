import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("forbidden-turns walkthrough and judge agree with an independent solution",()=>{
  const id="forbidden-turns";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.values?.at(-1),"3");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,k,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,2*m+3*k);
    const banned=new Set<string>();
    for(let i=2*m;i<a.length;i+=3)banned.add(a.slice(i,i+3).join(","));
    // Relax all legal transitions until no shorter arrival is possible.
    const d=Array.from({length:n+1},()=>Array<number>(n).fill(Infinity));
    d[n][0]=0;
    let changed=true;
    while(changed){
      changed=false;
      for(let i=0;i<2*m;i+=2){
        const u=a[i],v=a[i+1];
        for(let p=0;p<=n;p++){
          if(banned.has([p,u,v].join(","))||d[u][v]<=d[p][u]+1)continue;
          d[u][v]=d[p][u]+1;
          changed=true;
        }
      }
    }
    const best=Math.min(...d.map(row=>row[n-1]));
    assert.equal(Number(expected),Number.isFinite(best)?best:-1,stdin);
  }
});
