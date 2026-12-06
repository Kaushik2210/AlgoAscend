import Link from "next/link";
import { ArrowLeft, Timer } from "lucide-react";
import { ContestRoom } from "@/components/contest-room";
import { accountsAvailable } from "@/lib/auth";
import { contest, soloFormats } from "@/lib/contest";
import { problems } from "@/lib/problems";

export const metadata = { title: "Solo contests" };

export default function ContestsPage() {
  const titles = Object.fromEntries(Object.values(soloFormats).flatMap(format=>format.challenges.map(({ problemId }) => {
    const problem = problems.find(item => item.id === problemId);
    if (!problem) throw new Error(`Unknown contest challenge: ${problemId}`);
    return [problemId, problem.title];
  })));
  return <div className="shell inner-page">
    <Link className="text-link" href="/practice"><ArrowLeft size={16} aria-hidden="true"/> Practice library</Link>
    <div className="section-marker eyebrow"><Timer size={16} aria-hidden="true"/> TIMED PRACTICE</div>
    <h1>{contest.title}</h1>
    <p className="lede">Choose a timed solo format. Submit in C, Python, or Java, then review the editorials.</p>
    <ContestRoom titles={titles}/>
    {accountsAvailable() && <Link className="text-link account-actions" href="/practice/contests/shared">Open shared contests</Link>}
  </div>;
}
