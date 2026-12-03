export const sharedContestPath = "/practice/contests/shared";

export function isSharedContestId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value);
}

export type SharedContest = {
  id: string;
  host: boolean;
  joined: boolean;
  createdAt: string;
  startsAt: number | null;
  endsAt: number | null;
  serverTime: number;
  standings: { name: string; you: boolean; points: number; elapsedMs: number; solved: string[] }[];
};
