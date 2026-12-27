import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("divisible-grid-routes walkthrough and judge agree with an independent solution",()=>{
  const id="divisible-grid-routes";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonTables[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.cells.slice(-3),["1","2","0"]);
  const table=lessonTables[id];
  const [height,width,mod,...values]=problem.sample.stdin.trim().split(/\s+/).map(Number);
  const counts=Array.from({length:height*width},()=>Array<number>(mod).fill(0));
  function visit(row:number,col:number,sum:number){
    if(row===height||col===width)return;
    const index=row*width+col;
    sum+=values[index];
    counts[index][sum%mod]++;
    visit(row+1,col,sum);
    visit(row,col+1,sum);
  }
  visit(0,0,0);
  assert.deepEqual(table.rows,counts.map((_,i)=>Math.floor(i/width)+","+i%width));
  assert.deepEqual(table.columns,Array.from({length:mod},(_,r)=>String(r)));
  assert.deepEqual(frames.at(-1)?.cells,counts.flat().map(String));
  // The middle cell of the second row needs contributions from above and left.
  assert.deepEqual(frames[2].sources,[3,10]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,m,k,...grid]=stdin.trim().split(/\s+/).map(Number);
    function paths(i:number,j:number,total:number):number{
      if(i===n||j===m)return 0;
      total+=grid[i*m+j];
      if(i===n-1 && j===m-1)return Number(total%k===0);
      return paths(i+1,j,total)+paths(i,j+1,total);
    }
    assert.equal(Number(expected),paths(0,0,0)%1000000007,stdin);
  }
});
