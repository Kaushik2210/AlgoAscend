import { readFile, readdir } from "node:fs/promises";
import { getMigrations } from "better-auth/db/migration";
import { getAuth } from "../lib/auth.ts";
import { getDatabase } from "../lib/db.ts";

const auth = getAuth();
const database = getDatabase();
if (!auth || !database) throw new Error("Set DATABASE_URL, BETTER_AUTH_URL, and BETTER_AUTH_SECRET before migrating.");

const client = await database.connect();
try {
  await client.query("BEGIN");
  await client.query("SELECT pg_advisory_xact_lock(371294801)");
  await (await getMigrations(auth.options)).runMigrations();
  await client.query("CREATE TABLE IF NOT EXISTS algo_migrations (name text PRIMARY KEY)");
  const directory = new URL("../migrations/", import.meta.url);
  const paths = await readdir(directory).catch(error => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  for (const name of paths.filter(path => /^\d+-.+\.sql$/.test(path)).sort()) {
    const applied = await client.query("SELECT 1 FROM algo_migrations WHERE name = $1", [name]);
    if (applied.rowCount) continue;
    await client.query(await readFile(new URL(name, directory), "utf8"));
    await client.query("INSERT INTO algo_migrations (name) VALUES ($1)", [name]);
    console.log(`Applied ${name}`);
  }
  await client.query("COMMIT");
  console.log("Database schema is up to date.");
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  client.release();
  await database.end();
}
