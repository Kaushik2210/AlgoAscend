import { currentUser } from "@/lib/auth";
import { readJson } from "@/lib/http";
import { isSharedContestId } from "@/lib/shared-contest";
import { joinSharedContest, readSharedContest, startSharedContest } from "@/lib/shared-contest-store";

export const runtime = "nodejs";
type Context = { params: Promise<{ id: string }> };
const respond = (value: unknown, status = 200) => Response.json(value, { status, headers: { "Cache-Control": "private, no-store" } });

export async function GET(request: Request, { params }: Context) {
  try {
    const { id } = await params;
    if (!isSharedContestId(id)) return respond({ error: "Contest not found." }, 404);
    const user = await currentUser(request.headers);
    if (!user) return respond({ error: "Sign in to open this contest." }, 401);
    const room = await readSharedContest(id, user.id);
    return room ? respond(room) : respond({ error: "Contest not found." }, 404);
  } catch {
    return respond({ error: "Could not load the contest. Try again." }, 503);
  }
}

export async function POST(request: Request, { params }: Context) {
  if (request.headers.get("origin") !== process.env.BETTER_AUTH_URL?.replace(/\/$/, "")
    || !request.headers.get("content-type")?.startsWith("application/json")) {
    return respond({ error: "Expected same-origin JSON." }, 403);
  }
  try {
    const { id } = await params;
    if (!isSharedContestId(id)) return respond({ error: "Contest not found." }, 404);
    const user = await currentUser(request.headers);
    if (!user) return respond({ error: "Sign in to join or start a contest." }, 401);
    const body = await readJson(request.body, 1024).catch(() => null);
    const action = body && typeof body === "object" && "action" in body ? body.action : null;
    if (action === "join") await joinSharedContest(id, user.id);
    else if (action === "start") {
      if (!await startSharedContest(id, user.id)) return respond({ error: "Only the host can start this contest." }, 403);
    } else return respond({ error: "Choose a contest action." }, 400);

    const room = await readSharedContest(id, user.id);
    if (!room) return respond({ error: "Contest not found." }, 404);
    if (!room.joined) return respond({ error: "This contest has already ended." }, 409);
    return respond(room);
  } catch {
    return respond({ error: "Could not update the contest. Try again." }, 503);
  }
}
