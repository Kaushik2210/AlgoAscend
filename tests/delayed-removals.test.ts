import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("delayed-removals walkthrough and judge agree with an independent solution",()=>{
  const id="delayed-removals";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[8],"10");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const memo=new Map<string,number>();
    function score(s:string):number{
      if(memo.has(s))return memo.get(s)!;
      let best=0;
      for(let i=0;i<s.length;i++){
        for(let j=i;j<s.length && s[j]===s[i];j++){
          best=Math.max(best,(j-i+1)**2+score(s.slice(0,i)+s.slice(j+1)));
        }
      }
      memo.set(s,best);
      return best;
    }
    assert.equal(Number(expected),score(stdin.trim()),stdin);
  }
});
