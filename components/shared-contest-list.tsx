"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { sharedContestPath } from "@/lib/shared-contest";

type RoomSummary = { id: string; host: boolean; status: string; createdAt: string };

export function SharedContestList() {
  const router = useRouter();
  const [rooms, setRooms] = useState<RoomSummary[] | null>(null);
  const [login, setLogin] = useState(false);
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const abort = new AbortController();
    fetch("/api/shared-contests", { cache: "no-store", signal: abort.signal })
      .then(async response => {
        if (response.status === 401) { setLogin(true); return; }
        if (!response.ok) throw new Error("Unavailable");
        setRooms((await response.json()).rooms);
      })
      .catch(() => { if (!abort.signal.aborted) setMessage("Could not load your contests. Reload to retry."); });
    return () => abort.abort();
  }, []);

  async function create() {
    setCreating(true);
    setMessage("");
    try {
      const response = await fetch("/api/shared-contests", { method: "POST" });
      const data = await response.json();
      if (response.status === 401) { setLogin(true); return; }
      if (!response.ok) throw new Error(data.error);
      router.push(`${sharedContestPath}/${data.id}`);
    } catch (issue) {
      setMessage(issue instanceof Error ? issue.message : "Could not create the contest.");
    } finally {
      setCreating(false);
    }
  }

  return <section className="surface account-panel">
    <h2>Your contests</h2>
    {login ? <Link className="button primary account-actions" href={`/account?next=${sharedContestPath}`}>Sign in to create a contest</Link>
      : rooms === null ? <p role="status">{message || "Loading contests…"}</p> : <>
        <button className="button primary account-actions" type="button" disabled={creating} onClick={create}>Create shared contest</button>
        {rooms.length ? <ul className="contest-challenges">
          {rooms.map(room => <li key={room.id}>
            <div><h3>{room.host ? "Hosted Signal Sprint" : "Joined Signal Sprint"}</h3>
              <p>{room.status} · {new Date(room.createdAt).toLocaleDateString()}</p></div>
            <Link className="text-link" href={`${sharedContestPath}/${room.id}`}>Open contest</Link>
          </li>)}
        </ul> : <p className="account-actions">Join a contest from a friend’s invite link.</p>}
        <p role="status" className="account-feedback">{message}</p>
      </>}
  </section>;
}
