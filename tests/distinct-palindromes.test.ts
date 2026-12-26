import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("distinct-palindromes walkthrough and judge agree with an independent solution",()=>{
  const id="distinct-palindromes";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells.slice(-3),["4","2","6"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const s=stdin.trim(),words=new Set<string>();
    for(let mask=1;mask<(1<<s.length);mask++){
      let word="";
      for(let i=0;i<s.length;i++)if(mask&(1<<i))word+=s[i];
      if(word===[...word].reverse().join(""))words.add(word);
    }
    assert.equal(Number(expected),words.size,stdin);
  }
});
