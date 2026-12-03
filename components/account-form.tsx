"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { importBrowserGuest } from "@/lib/guest";
import { useProgressStatus } from "./progress-sync";

export function AccountForm({ contestDestination }: { contestDestination?: string }) {
  const syncStatus = useProgressStatus();
  const { data, isPending, error: sessionError } = authClient.useSession();
  const [registering, setRegistering] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setBusy(true);
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email")).trim().toLowerCase();
    const password = String(fields.get("password"));
    try {
      const result = registering
        ? await authClient.signUp.email({ email, password, name: String(fields.get("name")).trim() })
        : await authClient.signIn.email({ email, password });
      if (result.error) setMessage(result.error.status === 429
        ? "Too many attempts. Try again in a minute."
        : registering ? "Could not create an account with these details." : "Could not sign in. Check your email and password.");
    } catch {
      setMessage("Could not reach the account service. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    setMessage("");
    try {
      const result = await authClient.signOut();
      if (result.error) setMessage("Could not sign out. Try again.");
      else setRegistering(false);
    } catch {
      setMessage("Could not sign out. Try again.");
    } finally {
      setBusy(false);
    }
  }

  if (isPending) return <p role="status">Checking your session…</p>;
  return <section className="surface account-panel" aria-labelledby="account-heading">
    {data?.user ? <>
      <h2 id="account-heading">{data.user.name}</h2>
      <p>Signed in as {data.user.email}.</p>
      <p role="status">{syncStatus}</p>
      <div className="rehearsal-actions account-actions">
        <Link className="button primary" href={contestDestination ?? "/learn"}>{contestDestination ? "Return to shared contests" : "Open the roadmap"}</Link>
        <button className="button secondary" type="button" disabled={busy} onClick={signOut}>Sign out</button>
        <button className="button secondary" type="button" onClick={() => {
          if (importBrowserGuest(data.user.id)) setMessage("Guest progress merged into your account.");
          else setMessage("Guest progress was not saved to browser storage.");
        }}>Import progress from this browser</button>
      </div>
    </> : <>
      <h2 id="account-heading">{registering ? "Create your account" : "Sign in"}</h2>
      {sessionError && <p role="status">The account service is currently unavailable.</p>}
      <form className="account-fields" onSubmit={submit}>
        {registering && <label>Display name<input name="name" autoComplete="nickname" required minLength={2} maxLength={60}/></label>}
        <label>Email<input name="email" type="email" autoComplete="username" required maxLength={254}/></label>
        <label>Password<input name="password" type="password" autoComplete={registering ? "new-password" : "current-password"}
          required minLength={registering ? 12 : undefined} maxLength={128} aria-describedby={registering ? "account-password-help" : undefined}/></label>
        {registering && <p id="account-password-help">Use at least 12 characters.</p>}
        <button className="button primary" type="submit" disabled={busy}>{registering ? "Create account" : "Sign in"}</button>
      </form>
      <button className="button secondary account-actions" type="button" disabled={busy} onClick={() => {
        setRegistering(!registering);
        setMessage("");
      }}>{registering ? "Use an existing account" : "Create an account"}</button>
    </>}
    <p className="account-feedback" role="status">{message}</p>
  </section>;
}
