import { readUpcomingContests } from "@/lib/codeforces";
import { readJson } from "@/lib/http";

export async function GET() {
  try {
    const result = await fetch("https://codeforces.com/api/contest.list?gym=false", {
      next:{revalidate:600}, redirect:"error", signal:AbortSignal.timeout(8000),
    });
    if (!result.ok) throw new Error("Unavailable");
    const contests = readUpcomingContests(await readJson(result.body, 4_000_000),Date.now());
    if (!contests) throw new Error("Unexpected response");
    return Response.json({contests});
  } catch {
    return Response.json({error:"Upcoming rounds could not be loaded. Visit the Codeforces contest calendar."},{status:502});
  }
}
