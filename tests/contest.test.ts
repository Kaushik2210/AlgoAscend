import assert from "node:assert/strict";
import test from "node:test";
import { contest, startRound, recordContestAcceptance, contestScore, remainingTime } from "../lib/contest.ts";

test("contest accepts each eligible challenge once during the current round", () => {
  const round = startRound("first", 1000);
  assert.equal(remainingTime(round, 1000), contest.durationMs);
  assert.equal(contestScore(round), 0);
  const challenge = contest.challenges[0];
  const scored = recordContestAcceptance(round, round.id, challenge.problemId, 1450);
  assert.equal(scored?.solvedAt[challenge.problemId], 450);
  assert.equal(contestScore(scored), challenge.points);
  assert.equal(recordContestAcceptance(scored, round.id, challenge.problemId, 1600), scored);
  assert.equal(recordContestAcceptance(scored, round.id, "other-challenge", 1700), scored);
});

test("contest rejects early, expired, and stale submissions", () => {
  const round = startRound("first", 1000);
  const { problemId } = contest.challenges[0];
  const deadline = round.startedAt + contest.durationMs;
  assert.equal(remainingTime(round, deadline + 9000), 0);
  assert.equal(recordContestAcceptance(null, round.id, problemId, 1000), null);
  assert.equal(recordContestAcceptance(round, round.id, problemId, 999), round);
  assert.equal(recordContestAcceptance(round, round.id, problemId, deadline), round);
  const next = startRound("next", deadline);
  assert.equal(recordContestAcceptance(next, round.id, problemId, deadline + 1), next);
});

test("a solo format controls its time, allowed challenges, and scoring", () => {
  const round = startRound("interview", 1000, "interview-round");
  assert.equal(remainingTime(round, 1000), 35 * 60_000);
  assert.equal(recordContestAcceptance(round, round.id, "signal-sum", 2000), round);
  assert.equal(contestScore(recordContestAcceptance(round, round.id, "two-pointers-water-retention-practice", 2000)), 400);
});
