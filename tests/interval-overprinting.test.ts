import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("interval-overprinting walkthrough and judge agree with an independent solution",()=>{
  const id="interval-overprinting";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[3],"3");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const word=stdin.trim();
    // Undo the last stroke. Erased positions could hide any earlier letter.
    const memo=new Map<number,number>([[0,0]]);
    function undo(mask:number):number{
      const known=memo.get(mask);
      if(known!==undefined)return known;
      let best=word.length;
      for(let i=0;i<word.length;i++){
        if(!(mask&(1<<i)))continue;
        let left=mask;
        for(let j=i;j<word.length;j++){
          if(!(mask&(1<<j)))continue;
          if(word[j]!==word[i])break;
          left&=~(1<<j);
          best=Math.min(best,1+undo(left));
        }
      }
      memo.set(mask,best);
      return best;
    }
    assert.equal(Number(expected),undo((1<<word.length)-1),stdin);
  }
});
