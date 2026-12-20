import { test } from "node:test";
import assert from "node:assert/strict";
import { lessons } from "../lib/curriculum.ts";
import { lessonGraphs } from "../lib/lesson-graphs.ts";

test("a pinned vertex has room for its full inspection ring",()=>{
  // The graph uses a 340 by 200 viewBox with a radius 29 ring and a 3-unit stroke.
  const margin=29+3/2;
  for(const [id,graph] of Object.entries(lessonGraphs)){
    for(const [x,y] of graph.points){
      assert.ok(Math.min(x,y,340-x,200-y)>=margin,id+" at "+[x,y]);
    }
  }
});

test("the workflow branches keep the cycle above the path to the terminal",()=>{
  const {points,labels} = lessonGraphs["safe-workflow-states"];
  const y = (vertex:string)=>points[labels.indexOf(vertex)][1];
  assert.ok(Math.max(y("1"),y("2")) < y("0"));
  assert.ok(Math.min(y("3"),y("4")) > y("0"));
});

test("each graph step has consistent labels, targets and visible edges", () => {
  for (const lesson of lessons.filter(item => item.stage === 6 || lessonGraphs[item.id])) {
    const graph = lessonGraphs[lesson.id];
    assert.ok(graph,lesson.id);
    assert.equal(graph.frames.length,lesson.workedTrace?.length,lesson.id);
    assert.equal(new Set(graph.labels).size,graph.points.length,lesson.id);
    for (const [from,to] of graph.edges) {
      assert.ok(graph.labels.includes(from) && graph.labels.includes(to) && from !== to,lesson.id);
    }
    for (const frame of graph.frames) {
      const length = frame.count ?? graph.edges.length;
      assert.ok(length <= graph.edges.length,lesson.id);
      for (const edge of [...frame.via,...(frame.rejected ?? []),...(frame.oneWay ?? [])]) assert.ok(edge >= 0 && edge < length,lesson.id);
      for (const vertex of frame.focus) assert.ok(graph.labels.includes(vertex),lesson.id);
      if (graph.metric) assert.equal(frame.values?.length,graph.labels.length,lesson.id);
    }
  }
});
