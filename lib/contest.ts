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

export const soloFormats = {
  "signal-sprint": contest,
  "interview-round": {
    title:"Interview round", durationMs:35 * 60 * 1000,
    challenges:[
      {problemId:"exclusive-products-without-division-practice", points:200},
      {problemId:"two-pointers-water-retention-practice", points:400},
    ],
  },
  "algorithm-round": {
    title:"Algorithm round", durationMs:45 * 60 * 1000,
    challenges:[
      {problemId:"stable-counting-sort-practice", points:100},
      {problemId:"counting-unweighted-shortest-paths-practice", points:200},
      {problemId:"weighted-interval-scheduling-dp-practice", points:300},
    ],
  },
} as const;

export type SoloFormat = keyof typeof soloFormats;

export function soloFormat(id?: SoloFormat) {
  return soloFormats[id ?? "signal-sprint"] ?? contest;
}

export type ContestRound = {
  id: string;
  startedAt: number;
  format?: SoloFormat;
  solvedAt: Record<string, number>;
};

export function startRound(id: string, now: number, format:SoloFormat = "signal-sprint"): ContestRound {
  return { id, format, startedAt: now, solvedAt: {} };
}

export function remainingTime(round: ContestRound, now: number) {
  const {durationMs}=soloFormat(round.format);
  return Math.min(durationMs, Math.max(0, round.startedAt + durationMs - now));
}

export function contestScore(round: ContestRound | null) {
  return soloFormat(round?.format).challenges.reduce<number>((score, challenge) =>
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
  if (!soloFormat(round.format).challenges.some(challenge => challenge.problemId === problemId) || Object.hasOwn(round.solvedAt, problemId)) {
    return round;
  }
  return { ...round, solvedAt: { ...round.solvedAt, [problemId]: judgedAt - round.startedAt } };
}
