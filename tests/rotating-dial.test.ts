import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("rotating-dial walkthrough and judge agree with an independent solution",()=>{
  const id="rotating-dial";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.equal(frames.at(-1)?.cells[12],"9");
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [ring,word]=stdin.trim().split(/\s+/);
    const n=ring.length;
    const queue=[[0,0,0]],seen=new Set<number>();
    let answer=-1;
    for(const [i,used,cost] of queue){
      if(used===word.length){answer=cost;break;}
      const state=used*n+i;
      if(seen.has(state))continue;
      seen.add(state);
      queue.push([(i+n-1)%n,used,cost+1],[(i+1)%n,used,cost+1]);
      if(ring[i]===word[used])queue.push([i,used+1,cost+1]);
    }
    assert.equal(Number(expected),answer,stdin);
  }
});
