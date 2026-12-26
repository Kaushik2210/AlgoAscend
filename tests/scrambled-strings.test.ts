import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("scrambled-strings walkthrough and judge agree with an independent solution",()=>{
  const id="scrambled-strings";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[8],"Y");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [a,b]=stdin.trim().split(/\s+/);
    const cache=new Map<string,Set<string>>();
    function generate(s:string):Set<string>{
      if(cache.has(s))return cache.get(s)!;
      const results=new Set([s]);
      for(let k=1;k<s.length;k++){
        for(const x of generate(s.slice(0,k)))for(const y of generate(s.slice(k))){
          results.add(x+y);
          results.add(y+x);
        }
      }
      cache.set(s,results);
      return results;
    }
    assert.equal(expected.trim(),generate(a).has(b)?"YES":"NO",stdin);
  }
});
