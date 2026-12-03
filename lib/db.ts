import { Pool } from "pg";

let pool: Pool | undefined;

export function getDatabase() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  pool ??= new Pool({ connectionString, max: 4, connectionTimeoutMillis: 5000, idleTimeoutMillis: 10_000 });
  return pool;
}
