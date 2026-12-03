import { betterAuth } from "better-auth";
import { getDatabase } from "./db.ts";

export function accountsAvailable() {
  return Boolean(process.env.DATABASE_URL && process.env.BETTER_AUTH_URL && (process.env.BETTER_AUTH_SECRET?.length ?? 0) >= 32);
}

function makeAuth() {
  const database = getDatabase();
  if (!database || !accountsAvailable()) return null;
  return betterAuth({
    appName: "AlgoAscend",
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    database,
    emailAndPassword: { enabled: true, minPasswordLength: 12, maxPasswordLength: 128 },
    rateLimit: {
      enabled: true,
      storage: "database",
      customRules: {
        "/sign-up/email": { window: 60, max: 5 },
        "/sign-in/email": { window: 60, max: 10 },
      },
    },
    advanced: {
      ipAddress: { ipAddressHeaders: process.env.VERCEL ? ["x-vercel-forwarded-for"] : [] },
    },
  });
}

let instance: ReturnType<typeof makeAuth> | undefined;

export function getAuth() {
  if (instance === undefined) instance = makeAuth();
  return instance;
}

export async function currentUser(headers: Headers) {
  const session = await getAuth()?.api.getSession({ headers });
  return session?.user ?? null;
}
