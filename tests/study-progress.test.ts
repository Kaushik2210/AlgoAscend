import assert from "node:assert/strict";
import test from "node:test";
import { addStudyActivity, studyDay, studyWeek, dailyChallenge } from "../lib/study-progress.ts";

test("activity follows local calendar days and retains only recent nonempty days", () => {
  const today = new Date(2026, 10, 30, 23);
  const date = studyDay(today);
  const activity = addStudyActivity({"2024-01-01": {lessons:1, solves:0, reviews:0}}, today, {lessons:1, solves:0, reviews:2});
  assert.deepEqual(activity, {[date]: {lessons:1, solves:0, reviews:2}});
  assert.equal(studyWeek(today).at(-1), date);
  assert.deepEqual(addStudyActivity(activity, today, {lessons:0, solves:0, reviews:0}), activity);
});

test("the daily choice prefers completed lessons in the active stage and is stable on a date", () => {
  const options = [
    {id:"a", problem:"pa", stage:0}, {id:"b", problem:"pb", stage:1},
    {id:"c", problem:"pc", stage:1}, {id:"d", problem:"pd", stage:2},
  ];
  const day = "2026-11-30";
  assert.equal(dailyChallenge(options, day, ["b"], [], 1)?.problem, "pb");
  assert.equal(dailyChallenge(options, day, ["b"], ["pb"], 1)?.problem, "pc");
  assert.deepEqual(dailyChallenge(options, day, [], [], 1), dailyChallenge(options, day, [], [], 1));
  assert.equal(dailyChallenge(options, day, [], ["pa","pb","pc","pd"], 1), undefined);
});
