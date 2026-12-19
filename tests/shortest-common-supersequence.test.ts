import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("shortest-common-supersequence walkthrough and judge agree with an independent solution",()=>{
  const id="shortest-common-supersequence";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells,["3","3","2","3","2","1","2","1","0"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [a,b]=stdin.trim().split(/\s+/);
    // Enumerate interleavings, including every legal merge of matching letters.
    let best=a+b;
    function build(i:number,j:number,prefix:string){
      if(i===a.length || j===b.length){
        const word=prefix+a.slice(i)+b.slice(j);
        if(word.length<best.length || (word.length===best.length && word<best))best=word;
        return;
      }
      build(i+1,j,prefix+a[i]);
      build(i,j+1,prefix+b[j]);
      if(a[i]===b[j])build(i+1,j+1,prefix+a[i]);
    }
    build(0,0,"");
    assert.equal(expected.trim(),best,stdin);
  }
});
