export const contest = {
  id: "signal-sprint",
  title: "Signal Sprint",
  durationMs: 25 * 60 * 1000,
  challenges: [
    { problemId: "signal-sum", points: 100 },
    { problemId: "repair-order", points: 200 },
    { problemId: "first-signal", points: 300 },
  ],
} as const;

export type ContestRound = {
  id: string;
  startedAt: number;
  solvedAt: Record<string, number>;
};

export function startRound(id: string, now: number): ContestRound {
  return { id, startedAt: now, solvedAt: {} };
}

export function remainingTime(round: ContestRound, now: number) {
  return Math.min(contest.durationMs, Math.max(0, round.startedAt + contest.durationMs - now));
}

export function contestScore(round: ContestRound | null) {
  return contest.challenges.reduce((score, challenge) =>
    score + (Object.hasOwn(round?.solvedAt ?? {}, challenge.problemId) ? challenge.points : 0), 0);
}

export function recordContestAcceptance(
  round: ContestRound | null,
  roundId: string,
  problemId: string,
  judgedAt: number,
): ContestRound | null {
  if (!round || round.id !== roundId || judgedAt < round.startedAt || remainingTime(round, judgedAt) === 0) {
    return round;
  }
  if (!contest.challenges.some(challenge => challenge.problemId === problemId) || Object.hasOwn(round.solvedAt, problemId)) {
    return round;
  }
  return { ...round, solvedAt: { ...round.solvedAt, [problemId]: judgedAt - round.startedAt } };
}
