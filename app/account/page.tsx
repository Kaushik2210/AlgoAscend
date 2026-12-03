import Link from "next/link";
import { UserRound } from "lucide-react";
import { AccountForm } from "@/components/account-form";
import { accountsAvailable } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default function AccountPage() {
  return <div className="shell inner-page">
    <div className="section-marker eyebrow"><UserRound size={16} aria-hidden="true"/> ACCOUNT</div>
    <h1>Your learning account.</h1>
    {accountsAvailable() ? <AccountForm/> : <section className="surface account-panel">
      <h2>Guest learning</h2>
      <p>Accounts are unavailable in this deployment. You can still use the roadmap and save a progress backup.</p>
      <Link className="text-link" href="/learn">Open the roadmap</Link>
    </section>}
  </div>;
}
