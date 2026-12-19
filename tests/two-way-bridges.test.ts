import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("two-way-bridges walkthrough and judge agree with an independent solution",()=>{
  const id="two-way-bridges";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.map(f=>f.oneWay?.length),[0,1,2,3,3]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,2*m);
    // Each road can point either way or stay open in both directions.
    let minimum=Infinity;
    for(let code=0;code<3**m;code++){
      let choices=code,both=0;
      const g=Array.from({length:n},()=>[] as number[]);
      for(let i=0;i<m;i++){
        const dir=choices%3, u=a[2*i],v=a[2*i+1];
        if(dir!==1)g[u].push(v);
        if(dir!==0)g[v].push(u);
        if(dir===2)both++;
        choices=Math.floor(choices/3);
      }
      if(g.every((_,v)=>{
        const seen=new Set([v]);
        for(const u of seen)for(const w of g[u])seen.add(w);
        return seen.size===n;
      }))minimum=Math.min(minimum,both);
    }
    assert.equal(Number(expected),Number.isFinite(minimum)?minimum:-1,stdin);
  }
});
