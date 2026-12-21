import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("permutation-ranks walkthrough and judge agree with an independent solution",()=>{
  const id="permutation-ranks";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells.slice(-4),["0","1","2","2"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const signs=stdin.trim();
    const n=signs.length+1;
    function choose(prefix:number[]):number{
      if(prefix.length===n)return 1;
      let count=0;
      for(let v=0;v<n;v++){
        if(prefix.includes(v))continue;
        if(prefix.length && (prefix[prefix.length-1]<v)!==(signs[prefix.length-1]==="<"))continue;
        count+=choose([...prefix,v]);
      }
      return count;
    }
    assert.equal(Number(expected),choose([]),stdin);
  }
});
