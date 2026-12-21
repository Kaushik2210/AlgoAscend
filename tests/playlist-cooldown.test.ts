import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("playlist-cooldown walkthrough and judge agree with an independent solution",()=>{
  const id="playlist-cooldown";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,9);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[19],"18");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,length,k]=stdin.trim().split(/\s+/).map(Number);
    function count(list:number[]):number{
      if(list.length===length)return Number(new Set(list).size===n);
      let total=0;
      for(let song=0;song<n;song++){
        if(list.slice(Math.max(0,list.length-k)).includes(song))continue;
        total+=count([...list,song]);
      }
      return total;
    }
    assert.equal(Number(expected),count([])%1000000007,stdin);
  }
});
