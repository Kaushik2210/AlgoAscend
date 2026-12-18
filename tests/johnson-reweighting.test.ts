import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";

test("the graph uses exactly the reduced weights derived from its potentials",()=>{
  const graph=lessonGraphs["johnson-reweighting"];
  const h=graph.frames[1].values!.map(Number);
  const reduced=graph.edges.map(([u,v,w])=>Number(w)+h[Number(u)]-h[Number(v)]);
  assert.ok(reduced.every(w=>w>=0));
  assert.deepEqual(graph.frames[2].weights,reduced);
  assert.deepEqual(graph.frames[3].weights,reduced);
  assert.equal(graph.frames[4].weights,undefined);
});

test("johnson-reweighting has a matching judge and independently checked fixtures",()=>{
  const lesson=lessons.find(item=>item.id==="johnson-reweighting");
  assert.ok(lesson);
  assert.equal(lesson.stage,6);
  const problem=problems.find(item=>item.id===lesson.problem);
  assert.ok(problem);
  const fixtures=[problem.sample,...lessonCases[problem.id]];
  assert.ok(fixtures.length>=6);
  for(const {stdin,expected} of fixtures){
    const [n,m,q,...a]=stdin.trim().split(/\s+/).map(Number);
    assert.equal(a.length,3*m+2*q);
    // Floyd–Warshall independently checks Johnson's potential conversion.
    const d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
    for(let i=0;i<3*m;i+=3){
      const [u,v,w]=a.slice(i,i+3);
      d[u][v]=Math.min(d[u][v],w);
    }
    for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)
      d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
    const answers=[];
    for(let i=3*m;i<a.length;i+=2){
      const cost=d[a[i]][a[i+1]];
      answers.push(Number.isFinite(cost)?cost:"X");
    }
    assert.equal(d.some((row,i)=>row[i]<0)?"NEGATIVE CYCLE":answers.join("\n"),expected.trim(),stdin);
  }
});
