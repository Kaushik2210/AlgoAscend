import { notFound } from "next/navigation";
import { Terminal } from "lucide-react";
import { contest } from "@/lib/contest";
import { isSharedContestId } from "@/lib/shared-contest";
import { executionAvailable } from "@/lib/execution";
import { problems } from "@/lib/problems";
import { Workspace } from "@/components/workspace";

export default async function PracticeProblem({params, searchParams}: {params: Promise<{slug: string}>; searchParams: Promise<{round?: string | string[]; sharedContest?: string | string[]}>}) {
  const [{slug}, {round, sharedContest}] = await Promise.all([params, searchParams]);
  const problem = problems.find(item => item.id === slug);
  if (!problem) notFound();
  const sharedContestId = isSharedContestId(sharedContest) ? sharedContest : undefined;
  const contestRoundId = typeof round === "string" && contest.challenges.some(item => item.problemId === slug) ? round : undefined;
  return <div className="shell inner-page"><div className="section-marker eyebrow"><Terminal size={16}/> {sharedContestId ? "SHARED CONTEST" : contestRoundId ? "TIMED PRACTICE" : problem.topic.toUpperCase()}</div><h1>{problem.title}</h1><Workspace problem={problem} contestRoundId={sharedContestId ? undefined : contestRoundId} sharedContestId={sharedContestId} judgeAvailable={executionAvailable()} mentorAvailable={Boolean(process.env.MENTOR_CHAT_URL && process.env.MENTOR_MODEL)}/></div>;
}
