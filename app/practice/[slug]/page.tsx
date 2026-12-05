import { notFound } from "next/navigation";
import { Terminal } from "lucide-react";
import { soloFormats } from "@/lib/contest";
import { isSharedContestId } from "@/lib/shared-contest";
import { executionAvailable } from "@/lib/execution";
import { problems } from "@/lib/problems";
import { Workspace } from "@/components/workspace";

export default async function PracticeProblem({params, searchParams}: {params: Promise<{slug: string}>; searchParams: Promise<{round?: string | string[]; sharedContest?: string | string[]; memory?: string | string[]}>}) {
  const [{slug}, {round, sharedContest, memory}] = await Promise.all([params, searchParams]);
  const problem = problems.find(item => item.id === slug);
  if (!problem) notFound();
  const sharedContestId = isSharedContestId(sharedContest) ? sharedContest : undefined;
  const contestRoundId = typeof round === "string" && Object.values(soloFormats).some(format => format.challenges.some(item => item.problemId === slug)) ? round : undefined;
  return <div className="shell inner-page"><div className="section-marker eyebrow"><Terminal size={16}/> {sharedContestId ? "SHARED CONTEST" : contestRoundId ? "TIMED PRACTICE" : problem.topic.toUpperCase()}</div><h1>{problem.title}</h1><Workspace problem={problem} contestRoundId={sharedContestId ? undefined : contestRoundId} sharedContestId={sharedContestId} memoryMode={memory === "1" && !sharedContestId && !contestRoundId} judgeAvailable={executionAvailable()} mentorAvailable={Boolean(process.env.MENTOR_CHAT_URL && process.env.MENTOR_MODEL)}/></div>;
}
