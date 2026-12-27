import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("jump-tolls walkthrough and judge agree with an independent solution",()=>{
  const id="jump-tolls";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.focus,["2"]);
  assert.equal(frames.at(-1)?.values?.[2],"13");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,q,...data]=stdin.trim().split(/\s+/).map(Number);
    const results=[];
    for(let i=0;i<q;i++){
      let [u,k]=data.slice(2*n+2*i,2*n+2*i+2);
      const seen=new Map<number,[number,number]>();
      let sum=0;
      while(k>0){
        const last=seen.get(u);
        if(last){
          const len=last[0]-k;
          const reps=Math.floor(k/len);
          sum+=reps*(sum-last[1]);
          k%=len;
          if(!k)break;
        }
        seen.set(u,[k,sum]);
        sum+=data[2*u+1];
        u=data[2*u];
        k--;
      }
      results.push(u+" "+sum);
    }
    assert.equal(results.join("\n"),expected.trim(),stdin);
  }
});
