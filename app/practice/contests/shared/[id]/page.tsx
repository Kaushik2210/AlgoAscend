import Link from "next/link";
import { notFound } from "next/navigation";
import { UsersRound } from "lucide-react";
import { SharedContestRoom } from "@/components/shared-contest-room";
import { accountsAvailable } from "@/lib/auth";
import { contest } from "@/lib/contest";
import { problems } from "@/lib/problems";
import { isSharedContestId, sharedContestPath } from "@/lib/shared-contest";

export const metadata = { title: "Shared contest" };

export const dynamic = "force-dynamic";

export default async function SharedContestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isSharedContestId(id)) notFound();
  const titles = Object.fromEntries(contest.challenges.map(({ problemId }) => [
    problemId, problems.find(item => item.id === problemId)?.title ?? problemId,
  ]));
  return <div className="shell inner-page">
    <Link className="text-link" href={sharedContestPath}>My shared contests</Link>
    <div className="section-marker eyebrow"><UsersRound size={16} aria-hidden="true"/> SHARED CONTEST</div>
    <h1>{contest.title}</h1>
    <p className="lede">Each problem scores once when its submission is accepted before the deadline.</p>
    {accountsAvailable() ? <SharedContestRoom id={id} titles={titles}/> : <p>Shared contests require the account service.</p>}
  </div>;
}
