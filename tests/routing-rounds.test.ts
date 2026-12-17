import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

test("discounted-route has a matching judge and independently checked fixtures",()=>{
  const lesson=lessons.find(item=>item.id==="discounted-route");
  assert.ok(lesson);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [n,m,...edges]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(edges.length,3*m);
    // Try discounting each individual edge, including a no-discount pass.
    let best=Infinity;
    for(let chosen=-1;chosen<m;chosen++){
      const dist=Array<number>(n).fill(Infinity);
      dist[0]=0;
      for(let k=1;k<n;k++)for(let i=0;i<m;i++){
        const [u,v,w]=edges.slice(i*3,i*3+3);
        dist[v]=Math.min(dist[v],dist[u]+(i===chosen?Math.floor(w/2):w));
      }
      best=Math.min(best,dist[n-1]);
    }
    assert.equal(Number.isFinite(best)?best:-1,Number(expected),stdin);
  }
});

test("parallel-build-schedule has a matching judge and independently checked fixtures",()=>{
  const lesson=lessons.find(item=>item.id==="parallel-build-schedule");
  assert.ok(lesson);
  assert.equal(lesson.stage,14);
  assert.equal(lesson.minutes,30);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [n,m,...values]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(values.length,n+2*m);
    // Enumerate dependency chains and detect repeated vertices on each path.
    function finish(v:number,path:number[]):number{
      if(path.includes(v))return Infinity;
      let prior=0;
      for(let i=n;i<values.length;i+=2)if(values[i+1]===v)
        prior=Math.max(prior,finish(values[i],[...path,v]));
      return prior+values[v];
    }
    const longest=Math.max(...Array.from({length:n},(_,v)=>finish(v,[])));
    assert.equal(Number.isFinite(longest)?longest:-1,Number(expected),stdin);
  }
});
