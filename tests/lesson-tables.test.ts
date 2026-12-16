import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {lessonTables} from "../lib/lesson-tables.ts";

test("DP tables match their lesson timelines, dimensions and dependencies",()=>{
  for(const lesson of lessons.filter(item=>item.stage===9 || lessonTables[item.id])){
    const table=lessonTables[lesson.id];
    assert.ok(table,lesson.id);
    assert.equal(table.frames.length,lesson.workedTrace?.length,lesson.id);
    for(const frame of table.frames){
      assert.equal(frame.cells.length,table.rows.length*table.columns.length,lesson.id);
      for(const index of [...frame.focus,...frame.sources]){
        assert.ok(frame.cells[index] && frame.cells[index]!=="—",lesson.id);
      }
      assert.ok(!frame.focus.some(i=>frame.sources.includes(i)),lesson.id);
    }
  }
});

test("digit and probability states account for every outcome",()=>{
  const totals=(id:string)=>lessonTables[id].frames.map(f=>f.cells.reduce((sum,v)=>sum+(Number(v)||0),0));
  assert.deepEqual(totals("digit-dp"),[1,3,24,24]);
  assert.deepEqual(totals("probability-dp"),[1,7,43,43]);
});
