import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {traceQuestions} from "../lib/trace-questions.ts";

test("tree-path-loads walkthrough and judge agree with an independent solution",()=>{
  const id="tree-path-loads";
  const lesson=lessons.find(item=>item.id===id);
  assert.ok(lesson,"Missing lesson "+id);
  assert.equal(lesson.stage,6);
  assert.equal(lesson.minutes,19);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const frames=lessonGraphs[id].frames;
  assert.equal(frames.length,lesson.workedTrace?.length);
  assert.ok(traceQuestions[id]);
  assert.deepEqual(frames.at(-1)?.values,["0","2","2","2","1"]);
  const cases=[problem.sample,...lessonCases[problem.id]];
  assert.ok(cases.length>=7);
  for(const {stdin,expected} of cases){
    const [n,q,...data]=stdin.trim().split(/\s+/).map(Number);
    const loads=Array(n-1).fill(0);
    const adj:[number,number][][]=Array.from({length:n},()=>[]);
    for(let i=0;i<n-1;i++){
      const u=data[2*i],v=data[2*i+1];
      adj[u].push([v,i]);
      adj[v].push([u,i]);
    }
    for(let i=0;i<q;i++){
      const at=2*(n-1+i),target=data[at+1];
      function visit(u:number,parent:number):boolean{
        if(u===target)return true;
        for(const [v,edge] of adj[u]){
          if(v!==parent && visit(v,u)){
            loads[edge]++;
            return true;
          }
        }
        return false;
      }
      assert.ok(visit(data[at],-1));
    }
    assert.equal(loads.join(" "),expected.trim(),stdin);
  }
});
