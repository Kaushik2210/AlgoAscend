import { evaluateSubmission, validateRequest } from "@/lib/judge";
import { executeCode, executionAvailable } from "@/lib/execution";
import { readJson } from "@/lib/http";
import { currentUser } from "@/lib/auth";
import { canSubmitToSharedContest, recordSharedAcceptance } from "@/lib/shared-contest-store";

export const runtime = "nodejs";
export const maxDuration = 75;
let active = 0;
let windowStart = 0;
let requests = 0;

const failure = (error: string,status: number) => Response.json({error},{status});

export async function POST(request: Request) {
  if (!executionAvailable()) return failure("Code execution requires a configured sandbox or Judge0 service.",503);
  if (request.headers.get("sec-fetch-site") === "cross-site" || !request.headers.get("content-type")?.startsWith("application/json")) return failure("Expected same-origin JSON.",415);
  const now = Date.now();
  if (now - windowStart >= 60_000) {
    windowStart = now;
    requests = 0;
  }
  if (active >= 2 || requests >= 16) return failure("The judge is busy. Try again in a minute.",429);
  active++;
  requests++;
  try {
    const input = validateRequest(await readJson(request.body,192_000).catch(() => null));
    if (!input) return failure("Check the challenge, language, source and input size.",400);
    const { sharedContestId } = input;
    const contender = sharedContestId ? await currentUser(request.headers) : null;
    if (sharedContestId && !contender) return failure("Sign in to enter the shared contest.",401);
    if (sharedContestId && contender && !await canSubmitToSharedContest(sharedContestId, contender.id, input.problemId)) {
      return failure("This challenge is unavailable outside your contest window.",403);
    }
    const snapshot = process.env.ALGO_CLOUD_SNAPSHOT;
    const result = snapshot
      ? await (await import("@/lib/cloud-execution")).withCloudRunner(snapshot,request.signal,run => evaluateSubmission(input,run))
      : await evaluateSubmission(input,(source,language,stdin) => executeCode(source,language,stdin,request.signal));
    if (sharedContestId && contender && input.mode === "submit" && result.verdict === "Accepted") {
      result.contestScored = await recordSharedAcceptance(sharedContestId, contender.id, input.problemId);
    }
    return Response.json(result);
  } catch {
    return failure("The execution service did not return a result. Try again in a moment.",502);
  } finally {
    active--;
  }
}
