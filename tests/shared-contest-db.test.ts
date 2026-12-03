import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import { getDatabase } from "../lib/db.ts";
import { canSubmitToSharedContest, createSharedContest, joinSharedContest, readSharedContest, recordSharedAcceptance, startSharedContest } from "../lib/shared-contest-store.ts";

test("shared contest scoring enforces membership, host, window, and unique solves", {
  skip: !process.env.DATABASE_URL ? "Requires a migrated PostgreSQL database." : false,
}, async () => {
  const database = getDatabase();
  assert.ok(database);
  const host = randomUUID();
  const member = randomUUID();
  const late = randomUUID();
  try {
    for (const [id, name] of [[host, "Host"], [member, "Member"], [late, "Late"]]) {
      await database.query(`INSERT INTO "user" (id, name, email, "emailVerified", "createdAt", "updatedAt")
        VALUES ($1, $2, $3, false, now(), now())`, [id, name, `${id}@example.test`]);
    }
    const room = await createSharedContest(host);
    assert.equal((await readSharedContest(room, member))?.standings.length, 0);
    assert.equal(await canSubmitToSharedContest(room, host, "signal-sum"), false);
    assert.equal(await startSharedContest(room, member), false);
    await joinSharedContest(room, member);
    assert.equal(await startSharedContest(room, host), true);
    assert.equal(await canSubmitToSharedContest(room, late, "signal-sum"), false);
    assert.equal(await recordSharedAcceptance(room, late, "signal-sum"), false);
    assert.equal(await recordSharedAcceptance(room, member, "rolling-total"), false);
    assert.equal(await canSubmitToSharedContest(room, member, "signal-sum"), true);
    const concurrent = await Promise.all(Array.from({ length: 5 }, () => recordSharedAcceptance(room, member, "signal-sum")));
    assert.equal(concurrent.filter(Boolean).length, 1);
    const ranked = await readSharedContest(room, host);
    assert.deepEqual(ranked?.standings.map(item => [item.name, item.points]), [["Member", 100], ["Host", 0]]);
    await database.query("UPDATE shared_contests SET started_at = statement_timestamp() - interval '26 minutes' WHERE id = $1", [room]);
    assert.equal(await recordSharedAcceptance(room, member, "repair-order"), false);
    await joinSharedContest(room, late);
    assert.equal((await readSharedContest(room, late))?.joined, false);
  } finally {
    await database.query('DELETE FROM "user" WHERE id = ANY($1::text[])', [[host, member, late]]);
    await database.end();
  }
});
