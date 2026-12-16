import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

// Simulate each possible cutting order on small fixtures.
function cutCost(boundaries:number[],cuts:number[]):number{
  if(!cuts.length) return 0;
  return Math.min(...cuts.map(c=>{
    const i=boundaries.findIndex(b=>b>c);
    const cost=boundaries[i]-boundaries[i-1];
    return cost+cutCost(boundaries.toSpliced(i,0,c),cuts.filter(x=>x!==c));
  }));
}

// Enumerate entire paths independently, then score their union.
function delivery(rows:number,cols:number,values:number[]){
  function paths(path:number[]):number[][]{
    if(path.length===rows) return [path];
    const c=path[path.length-1];
    return [c-1,c,c+1].filter(x=>x>=0 && x<cols).flatMap(x=>paths([...path,x]));
  }
  const right=paths([cols-1]);
  let best=0;
  for(const a of paths([0])) for(const b of right){
    let total=0;
    for(let i=0;i<rows;i++){
      total+=values[i*cols+a[i]];
      if(a[i]!==b[i]) total+=values[i*cols+b[i]];
    }
    best=Math.max(best,total);
  }
  return best;
}

for(const id of ["minimum-cut-order-cost","two-courier-grid"]){
  test(id+" has a timed prompt and a worked answer consistent with exhaustive search",()=>{
    const lesson=lessons.find(l=>l.id===id);
    assert.ok(lesson);
    assert.equal(lesson.stage,14);
    assert.equal(lesson.minutes,30);
    const problem=problems.find(p=>p.id===lesson.problem);
    assert.ok(problem);
    const table=lessonTables[id];
    assert.equal(table.frames.length,lesson.workedTrace?.length);
    const end=table.frames[table.frames.length-1];
    assert.equal(end.cells[end.focus[0]],problem.sample.expected.trim());
    const cases=[problem.sample,...lessonCases[problem.id]];
    assert.ok(cases.length>=6);
    for(const {stdin,expected} of cases){
      const [n,m,...values]=stdin.trim().split(/\s+/).map(Number);
      const cuts=id==="minimum-cut-order-cost";
      assert.equal(values.length,cuts?m:n*m);
      assert.equal(cuts?cutCost([0,n],values):delivery(n,m,values),Number(expected),stdin);
    }
  });
}
