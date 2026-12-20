import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("inversion-distribution walkthrough and judge agree with an independent solution",()=>{
  const id="inversion-distribution";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[11],"5");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,k]=stdin.trim().split(/\s+/).map(Number);
    let count=0;
    function permute(prefix:number[]){
      if(prefix.length===n){
        let inversions=0;
        for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(prefix[j]>prefix[i])inversions++;
        if(inversions===k)count++;
        return;
      }
      for(let x=1;x<=n;x++)if(!prefix.includes(x))permute([...prefix,x]);
    }
    permute([]);
    assert.equal(Number(expected),count,stdin);
  }
});
