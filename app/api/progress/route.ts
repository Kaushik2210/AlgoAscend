import { currentUser } from "@/lib/auth";
import { getDatabase } from "@/lib/db";
import { readJson } from "@/lib/http";
import { guestBackupLimit, validProgress, progressOf } from "@/lib/guest-backup";
import { applyProgressEdits, emptyProgress } from "@/lib/progress-sync";

export const runtime = "nodejs";
const reply = (data: unknown, status = 200) => Response.json(data, {
  status,
  headers: { "Cache-Control": "private, no-store" },
});

export async function GET(request: Request) {
  try {
    const user = await currentUser(request.headers);
    const database = getDatabase();
    if (!user || !database) return reply({ error: "Sign in to sync progress." }, 401);
    const stored = await database.query("SELECT progress FROM learning_progress WHERE user_id = $1", [user.id]);
    return reply({ userId: user.id, progress: { ...emptyProgress, ...stored.rows[0]?.progress } });
  } catch {
    return reply({ error: "Progress sync is temporarily unavailable." }, 503);
  }
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== process.env.BETTER_AUTH_URL?.replace(/\/$/, "")
    || !request.headers.get("content-type")?.startsWith("application/json")) {
    return reply({ error: "Expected same-origin JSON." }, 403);
  }
  try {
    const user = await currentUser(request.headers);
    const database = getDatabase();
    if (!user || !database) return reply({ error: "Sign in to sync progress." }, 401);
    const payload = await readJson(request.body, guestBackupLimit * 2 + 512).catch(() => null);
    if (!payload || typeof payload !== "object" || !("userId" in payload) || payload.userId !== user.id
      || !("base" in payload) || !validProgress(payload.base) || !("progress" in payload) || !validProgress(payload.progress)) {
      return reply({ error: "Check the account and progress data." }, 400);
    }

    const client = await database.connect();
    try {
      await client.query("BEGIN");
      await client.query("INSERT INTO learning_progress (user_id) VALUES ($1) ON CONFLICT DO NOTHING", [user.id]);
      const row = await client.query("SELECT progress FROM learning_progress WHERE user_id = $1 FOR UPDATE", [user.id]);
      const previous = { ...emptyProgress, ...row.rows[0].progress };
      const progress = applyProgressEdits(previous, progressOf(payload.base), progressOf(payload.progress));
      const serialized = JSON.stringify(progress);
      if (Buffer.byteLength(serialized) > guestBackupLimit) {
        await client.query("ROLLBACK");
        return reply({ error: "This account has reached its progress storage limit." }, 413);
      }
      await client.query("UPDATE learning_progress SET progress = $2 WHERE user_id = $1", [user.id, serialized]);
      await client.query("COMMIT");
      return reply({ userId: user.id, progress });
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } catch {
    return reply({ error: "Progress sync is temporarily unavailable." }, 503);
  }
}
