import {test} from "node:test";
import assert from "node:assert/strict";
import {lessons} from "../lib/curriculum.ts";
import {traceQuestions} from "../lib/trace-questions.ts";
import {lessonTables} from "../lib/lesson-tables.ts";
import {lessonGraphs} from "../lib/lesson-graphs.ts";

test("each prediction is attached to a step with a real next state",()=>{
  for(const id of Object.keys(lessonTables))assert.ok(traceQuestions[id],id);
  for(const id of Object.keys(lessonGraphs))assert.ok(traceQuestions[id],id);
  for(const [id,check] of Object.entries(traceQuestions)){
    const lesson=lessons.find(l=>l.id===id);
    assert.ok(lesson?.workedTrace,id);
    assert.ok(check.step>=1 && check.step<lesson.workedTrace.length,id);
    assert.equal(new Set(check.options).size,3,id);
    assert.ok(check.options.includes(check.answer),id);
    assert.ok(check.hint.length>15 && check.reason.length>15,id);
  }
});

test("every new challenge has its own optional prediction",()=>{
  for(const id of ["second-distinct-walk","optimal-endgame-dp","discounted-route","parallel-build-schedule","palindrome-cut-budget","target-sign-count"])assert.ok(traceQuestions[id],id);
});
