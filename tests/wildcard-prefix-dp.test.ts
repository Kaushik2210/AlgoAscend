import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("wildcard-prefix-dp has a matching walkthrough and independently verified cases",()=>{
  const id="wildcard-prefix-dp";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells.slice(-4),["0","0","1","1"]);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=7);
  for(const {stdin,expected} of fixtures){
    const [text,pattern]=stdin.trim().split(/\s+/);
    // Try each possible length for a star, including zero.
    function matches(i:number,j:number):boolean{
      if(j===pattern.length)return i===text.length;
      if(pattern[j]==="*"){
        for(let end=i;end<=text.length;end++)if(matches(end,j+1))return true;
        return false;
      }
      return i<text.length && (pattern[j]==="?" || text[i]===pattern[j]) && matches(i+1,j+1);
    }
    assert.equal(matches(0,0)?"YES":"NO",expected.trim());
  }
});
