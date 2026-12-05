import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeHandle, readRatingHistory, readUpcomingContests } from "../lib/codeforces.ts";

test("only syntactically valid handles can form rating requests", () => {
  assert.equal(normalizeHandle("  Tourist  "), "tourist");
  assert.equal(normalizeHandle("a_b-123"), "a_b-123");
  assert.equal(normalizeHandle("a;b"), null);
  assert.equal(normalizeHandle("a&lang=en"), null);
  assert.equal(normalizeHandle(null), null);
});

test("rating history is ordered, limited and contains only public contest fields", () => {
  const row = {contestId:1,contestName:"Round 1",rank:4,ratingUpdateTimeSeconds:10,oldRating:0,newRating:1350,handle:"student"};
  const history = readRatingHistory({status:"OK",result:[{...row,contestId:2,ratingUpdateTimeSeconds:20},row,{contestName:"Incomplete"}]});
  assert.deepEqual(history?.map(item => item.contestId),[2,1]);
  assert.equal(history?.[1].delta,1350);
  assert.ok(!Object.hasOwn(history?.[0] ?? {},"handle"));
  assert.deepEqual(readRatingHistory({status:"OK",result:[]}),[]);
  assert.equal(readRatingHistory({status:"FAILED"}),null);
});

test("only scheduled contests with valid future dates appear in order", () => {
  const row = (id:number, phase:string, startTimeSeconds:number) => ({id, phase, startTimeSeconds, name:"Round "+id});
  const payload = {status:"OK",result:[row(3,"BEFORE",30),row(1,"BEFORE",1),row(9,"FINISHED",99),row(2,"BEFORE",20)]};
  assert.deepEqual(readUpcomingContests(payload,10_000)?.map(item=>item.id),[2,3]);
  assert.equal(readUpcomingContests({status:"FAILED"},0),null);
});
