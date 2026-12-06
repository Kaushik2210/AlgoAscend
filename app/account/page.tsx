import Link from "next/link";
import { UserRound } from "lucide-react";
import { AccountForm } from "@/components/account-form";
import { accountsAvailable } from "@/lib/auth";
import { isSharedContestId, sharedContestPath } from "@/lib/shared-contest";

export const metadata = { title: "Learning account" };

export const dynamic = "force-dynamic";

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const contestDestination = typeof next === "string" && (next === sharedContestPath || (next.startsWith(sharedContestPath + "/")
    && isSharedContestId(next.slice(sharedContestPath.length + 1)))) ? next : undefined;
  return <div className="shell inner-page">
    <div className="section-marker eyebrow"><UserRound size={16} aria-hidden="true"/> ACCOUNT</div>
    <h1>Your learning account.</h1>
    {accountsAvailable() ? <AccountForm contestDestination={contestDestination}/> : <section className="surface account-panel">
      <h2>Guest learning</h2>
      <p>Accounts are unavailable in this deployment. You can still use the roadmap and save a progress backup.</p>
      <Link className="text-link" href="/learn">Open the roadmap</Link>
    </section>}
  </div>;
}
