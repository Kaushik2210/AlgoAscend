import assert from "node:assert/strict";
import test from "node:test";
import { lessons } from "../lib/curriculum.ts";
import { learningPaths, pathStatus } from "../lib/learning-paths.ts";

test("all prerequisite links resolve to earlier published nodes in each path",()=>{
  const published = new Set(lessons.map(item=>item.id));
  for(const {nodes} of Object.values(learningPaths)){
    const earlier=new Set<string>();
    for(const {id,requires} of nodes){
      assert.ok(published.has(id),id);
      for(const prerequisite of requires) assert.ok(earlier.has(prerequisite),id);
      earlier.add(id);
    }
  }
});
test("skill map status prioritizes due reviews without locking lesson links",()=>{
  assert.equal(pathStatus("b",["a"],new Set(),new Set(),new Set()),"Preparation suggested");
  assert.equal(pathStatus("b",["a"],new Set(["a"]),new Set(),new Set()),"Ready");
  assert.equal(pathStatus("b",["a"],new Set(["a","b"]),new Set(),new Set(["b"])),"Review due");
});
