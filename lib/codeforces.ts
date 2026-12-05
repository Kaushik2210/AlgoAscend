export type RatingEntry = {contestId: number; contestName: string; rank: number; updatedAt: number; rating: number; delta: number};

export function normalizeHandle(raw: string | null): string | null {
  const handle = raw?.trim().toLowerCase();
  return handle && /^[a-z0-9_.-]{1,24}$/.test(handle) ? handle : null;
}

export function readRatingHistory(payload: unknown): RatingEntry[] | null {
  if (!payload || typeof payload !== "object") return null;
  const {status,result} = payload as Record<string,unknown>;
  if (status !== "OK" || !Array.isArray(result)) return null;
  const entries: RatingEntry[] = [];

  for (const row of result) {
    if (!row || typeof row !== "object") continue;
    const {contestId,contestName,rank,ratingUpdateTimeSeconds,oldRating,newRating} = row as Record<string,unknown>;
    if (typeof contestName !== "string" || typeof contestId !== "number" || typeof rank !== "number" || typeof ratingUpdateTimeSeconds !== "number" || typeof oldRating !== "number" || typeof newRating !== "number") continue;
    if (![contestId,rank,ratingUpdateTimeSeconds,oldRating,newRating].every(Number.isSafeInteger)) continue;
    entries.push({contestId,contestName,rank,updatedAt:ratingUpdateTimeSeconds*1000,rating:newRating,delta:newRating-oldRating});
  }

  return entries.sort((left,right) => right.updatedAt-left.updatedAt).slice(0,12);
}

export type UpcomingContest = {id:number; name:string; startsAt:number};

export function readUpcomingContests(payload:unknown, now:number): UpcomingContest[] | null {
  if (!payload || typeof payload !== "object" || !("status" in payload) || payload.status !== "OK"
    || !("result" in payload) || !Array.isArray(payload.result)) return null;
  const entries:UpcomingContest[] = [];
  for (const item of payload.result) {
    if (!item || typeof item !== "object") continue;
    const {id,name,phase,startTimeSeconds}=item;
    if (phase !== "BEFORE" || !Number.isSafeInteger(id) || id <= 0 || typeof name !== "string" || !name.trim()
      || !Number.isSafeInteger(startTimeSeconds) || startTimeSeconds * 1000 <= now || startTimeSeconds > 8_640_000_000_000) continue;
    entries.push({id,name,startsAt:startTimeSeconds*1000});
  }
  return entries.sort((a,b)=>a.startsAt-b.startsAt).slice(0,8);
}
