import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";
import {problems} from "../lib/problems.ts";
import {lessonCases} from "../lib/lesson-cases.ts";

for(const id of ["safe-workflow-states","alternating-color-route"]){
  test(id+" has a timed prompt, a graph walkthrough and verified judge cases",()=>{
    const lesson = lessons.find(l=>l.id===id);
    assert.ok(lesson);
    assert.equal(lesson.stage,14);
    assert.equal(lesson.minutes,30);
    const problem = problems.find(p=>p.id===lesson.problem);
    assert.ok(problem);
    assert.equal(lessonGraphs[id].frames.length,lesson.workedTrace?.length);
    const cases = [problem.sample,...lessonCases[problem.id]];
    assert.ok(cases.length>=6);
    for(const {stdin,expected} of cases){
      const [n,m,...data] = stdin.trim().split(/\s+/).map(Number);
      const vertices = Array.from({length:n},(_,i)=>i);
      const safe = id==="safe-workflow-states";
      const width = safe ? 2 : 3;
      assert.equal(data.length,width*m);
      const edges = Array.from({length:m},(_,i)=>data.slice(i*width,(i+1)*width));
      if(safe){
        // Transitive closure gives an independent check for a reachable cycle.
        const reaches = vertices.map(u=>vertices.map(v=>edges.some(([a,b])=>a===u && b===v)));
        for(const k of vertices) for(const u of vertices) for(const v of vertices)
          reaches[u][v] ||= reaches[u][k] && reaches[k][v];
        assert.equal(vertices.filter(u=>!vertices.some(v=>reaches[u][v] && reaches[v][v])).length,Number(expected));
      }else{
        // Repeated relaxation on the expanded graph. Either first edge is legal.
        const distance = vertices.map(i=>i===0 ? [0,0] : [Infinity,Infinity]);
        for(let t=0;t<2*n;t++) for(const [u,v,c] of edges)
          distance[v][c]=Math.min(distance[v][c],1+distance[u][1-c]);
        const best = Math.min(...distance[n-1]);
        assert.equal(Number.isFinite(best)?best:-1,Number(expected));
      }
    }
  });
}
