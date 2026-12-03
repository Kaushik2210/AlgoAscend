import { randomUUID } from "node:crypto";
import { contest } from "./contest.ts";
import { getDatabase } from "./db.ts";
import type { SharedContest } from "./shared-contest.ts";

const duration = contest.durationMs;

function database() {
  const db = getDatabase();
  if (!db) throw new Error("A database is required for shared contests.");
  return db;
}

export async function createSharedContest(userId: string) {
  const id = randomUUID();
  await database().query(`
    WITH room AS (
      INSERT INTO shared_contests (id, owner_id) VALUES ($1, $2) RETURNING id
    )
    INSERT INTO shared_contest_members (contest_id, user_id) SELECT id, $2 FROM room
  `, [id, userId]);
  return id;
}

export async function listSharedContests(userId: string) {
  const result = await database().query<{ id: string; host: boolean; createdAt: Date; status: string }>(`
    SELECT room.id, (room.owner_id = $1) AS host, room.created_at AS "createdAt",
      CASE WHEN room.started_at IS NULL THEN 'Waiting'
        WHEN room.started_at + ($2::integer * interval '1 millisecond') <= statement_timestamp() THEN 'Finished'
        ELSE 'In progress' END AS status
    FROM shared_contest_members member JOIN shared_contests room ON room.id = member.contest_id
    WHERE member.user_id = $1 ORDER BY member.joined_at DESC LIMIT 25
  `, [userId, duration]);
  return result.rows;
}

export async function readSharedContest(id: string, userId: string): Promise<SharedContest | null> {
  const db = database();
  const result = await db.query<{
    id: string; host: boolean; joined: boolean; createdAt: Date; startedAt: Date | null; serverTime: Date;
  }>(`
    SELECT id, (owner_id = $2) AS host, created_at AS "createdAt", started_at AS "startedAt",
      statement_timestamp() AS "serverTime",
      EXISTS (SELECT 1 FROM shared_contest_members WHERE contest_id = $1 AND user_id = $2) AS joined
    FROM shared_contests WHERE id = $1
  `, [id, userId]);
  const room = result.rows[0];
  if (!room) return null;
  const startsAt = room.startedAt?.getTime() ?? null;
  const standings = room.joined ? (await db.query<SharedContest["standings"][number]>(`
    SELECT left(entrant.name, 60) AS name, member.user_id = $2 AS you,
      coalesce(sum(solve.points), 0)::integer AS points,
      coalesce(sum(solve.elapsed_ms), 0)::integer AS "elapsedMs",
      coalesce(array_agg(solve.problem_id ORDER BY solve.problem_id) FILTER (WHERE solve.problem_id IS NOT NULL), '{}') AS solved
    FROM shared_contest_members member
    JOIN "user" entrant ON entrant.id = member.user_id
    LEFT JOIN shared_contest_solves solve ON solve.contest_id = member.contest_id AND solve.user_id = member.user_id
    WHERE member.contest_id = $1
    GROUP BY member.user_id, member.joined_at, entrant.name
    ORDER BY points DESC, "elapsedMs" ASC, member.joined_at ASC, member.user_id
  `, [id, userId])).rows : [];
  return {
    id: room.id, host: room.host, joined: room.joined, createdAt: room.createdAt.toISOString(),
    startsAt, endsAt: startsAt === null ? null : startsAt + duration,
    serverTime: room.serverTime.getTime(), standings,
  };
}

export async function joinSharedContest(id: string, userId: string) {
  await database().query(`
    INSERT INTO shared_contest_members (contest_id, user_id)
    SELECT id, $2 FROM shared_contests WHERE id = $1
      AND (started_at IS NULL OR started_at + ($3::integer * interval '1 millisecond') > statement_timestamp())
    ON CONFLICT DO NOTHING
  `, [id, userId, duration]);
}

export async function startSharedContest(id: string, userId: string) {
  const result = await database().query(`
    UPDATE shared_contests SET started_at = coalesce(started_at, statement_timestamp())
    WHERE id = $1 AND owner_id = $2
  `, [id, userId]);
  return Boolean(result.rowCount);
}

export async function canSubmitToSharedContest(id: string, userId: string, problemId: string) {
  if (!contest.challenges.some(challenge => challenge.problemId === problemId)) return false;
  const result = await database().query(`
    SELECT 1 FROM shared_contests room
    JOIN shared_contest_members member ON member.contest_id = room.id AND member.user_id = $2
    WHERE room.id = $1 AND room.started_at <= statement_timestamp()
      AND room.started_at + ($3::integer * interval '1 millisecond') > statement_timestamp()
  `, [id, userId, duration]);
  return Boolean(result.rowCount);
}

export async function recordSharedAcceptance(id: string, userId: string, problemId: string) {
  const challenge = contest.challenges.find(item => item.problemId === problemId);
  if (!challenge) return false;
  const result = await database().query(`
    INSERT INTO shared_contest_solves (contest_id, user_id, problem_id, points, elapsed_ms)
    SELECT room.id, member.user_id, $3, $4, floor(extract(epoch FROM statement_timestamp() - room.started_at) * 1000)::integer
    FROM shared_contests room
    JOIN shared_contest_members member ON member.contest_id = room.id AND member.user_id = $2
    WHERE room.id = $1 AND room.started_at <= statement_timestamp()
      AND room.started_at + ($5::integer * interval '1 millisecond') > statement_timestamp()
    ON CONFLICT DO NOTHING
  `, [id, userId, problemId, challenge.points, duration]);
  return Boolean(result.rowCount);
}
