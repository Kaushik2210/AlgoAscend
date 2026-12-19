import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("boolean-parenthesization walkthrough and judge agree with an independent solution",()=>{
  const id="boolean-parenthesization";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[3],"2/3");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const expr=stdin.trim();
    function results(s:string):number[]{
      if(s.length===1)return [Number(s)];
      const answers:number[]=[];
      for(let i=1;i<s.length;i+=2){
        for(const a of results(s.slice(0,i)))for(const b of results(s.slice(i+1)))
          answers.push(s[i]==="&"?a&b:s[i]==="|"?a|b:a^b);
      }
      return answers;
    }
    assert.equal(results(expr).filter(Boolean).length,Number(expected),expr);
  }
});
