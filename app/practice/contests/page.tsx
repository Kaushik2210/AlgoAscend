import Link from "next/link";
import { ArrowLeft, Timer } from "lucide-react";
import { ContestRoom } from "@/components/contest-room";
import { contest } from "@/lib/contest";
import { problems } from "@/lib/problems";

export default function ContestsPage() {
  const titles = Object.fromEntries(contest.challenges.map(({ problemId }) => {
    const problem = problems.find(item => item.id === problemId);
    if (!problem) throw new Error(`Unknown contest challenge: ${problemId}`);
    return [problemId, problem.title];
  }));
  return <div className="shell inner-page">
    <Link className="text-link" href="/practice"><ArrowLeft size={16} aria-hidden="true"/> Practice library</Link>
    <div className="section-marker eyebrow"><Timer size={16} aria-hidden="true"/> TIMED PRACTICE</div>
    <h1>{contest.title}</h1>
    <p className="lede">Three challenges, 25 minutes. Submit in C, Python, or Java, then use the editorials to upsolve.</p>
    <ContestRoom titles={titles}/>
    <Link className="text-link account-actions" href="/practice/contests/shared">Open shared contests</Link>
  </div>;
}
