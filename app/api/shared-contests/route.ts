import { currentUser } from "@/lib/auth";
import { createSharedContest, listSharedContests } from "@/lib/shared-contest-store";

export const runtime = "nodejs";
const respond = (value: unknown, status = 200) => Response.json(value, { status, headers: { "Cache-Control": "private, no-store" } });

export async function GET(request: Request) {
  try {
    const user = await currentUser(request.headers);
    if (!user) return respond({ error: "Sign in to view shared contests." }, 401);
    return respond({ rooms: await listSharedContests(user.id) });
  } catch {
    return respond({ error: "Shared contests are temporarily unavailable." }, 503);
  }
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== process.env.BETTER_AUTH_URL?.replace(/\/$/, "")) {
    return respond({ error: "Expected a same-origin request." }, 403);
  }
  try {
    const user = await currentUser(request.headers);
    if (!user) return respond({ error: "Sign in to create a contest." }, 401);
    return respond({ id: await createSharedContest(user.id) }, 201);
  } catch {
    return respond({ error: "Could not create a contest. Try again." }, 503);
  }
}
