import Link from "next/link";
import { UsersRound } from "lucide-react";
import { SharedContestList } from "@/components/shared-contest-list";
import { accountsAvailable } from "@/lib/auth";

export const metadata = { title: "Shared contests" };

export const dynamic = "force-dynamic";

export default function SharedContestsPage() {
  return <div className="shell inner-page">
    <Link className="text-link" href="/practice/contests">Back to solo practice</Link>
    <div className="section-marker eyebrow"><UsersRound size={16} aria-hidden="true"/> SHARED CONTESTS</div>
    <h1>Compete together.</h1>
    <p className="lede">Invite friends to a Signal Sprint. Everyone gets the same three problems and a shared 25-minute clock.</p>
    {accountsAvailable() ? <SharedContestList/> : <p>Shared contests require the account service. Solo Signal Sprint is available in this deployment.</p>}
  </div>;
}
