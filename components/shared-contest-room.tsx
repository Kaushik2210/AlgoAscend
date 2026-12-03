"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { contest } from "@/lib/contest";
import { sharedContestPath } from "@/lib/shared-contest";
import type { SharedContest } from "@/lib/shared-contest";

type Reading = { room: SharedContest; receivedAt: number };

export function SharedContestRoom({ id, titles }: { id: string; titles: Record<string, string> }) {
  const [reading, setReading] = useState<Reading | null>(null);
  const [tick, setTick] = useState(0);
  const [notice, setNotice] = useState("");
  const [login, setLogin] = useState(false);
  const [pending, setPending] = useState(false);
  const roomHeading = useRef<HTMLHeadingElement>(null);
  const endpoint = `/api/shared-contests/${id}`;
  const room = reading?.room;

  function show(room: SharedContest) {
    const receivedAt = performance.now();
    setReading(current => current && current.room.serverTime > room.serverTime ? current : { room, receivedAt });
  }

  useEffect(() => {
    const abort = new AbortController();
    async function refresh() {
      try {
        const response = await fetch(endpoint, { cache: "no-store", signal: abort.signal });
        if (response.status === 401) {
          setReading(null);
          setLogin(true);
          return;
        }
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        show(data);
      } catch (issue) {
        if (!abort.signal.aborted) setNotice(issue instanceof Error ? issue.message : "Could not load the contest.");
      }
    }
    const poll = window.setInterval(() => void refresh(), 5000);
    const clock = window.setInterval(() => setTick(performance.now()), 1000);
    void refresh();
    return () => {
      abort.abort();
      window.clearInterval(poll);
      window.clearInterval(clock);
    };
  }, [endpoint]);

  async function act(action: "join" | "start") {
    setPending(true);
    setNotice("");
    try {
      const response = await fetch(endpoint, {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      show(data);
      roomHeading.current?.focus();
    } catch (issue) {
      setNotice(issue instanceof Error ? issue.message : "Could not update the contest.");
    } finally {
      setPending(false);
    }
  }

  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(new URL(`${sharedContestPath}/${id}`, window.location.origin).href);
      setNotice("Invite link copied.");
    } catch {
      setNotice("Copy this page’s address to share the invite.");
    }
  }

  const accountLink = `/account?next=${sharedContestPath}/${id}`;
  if (login) return <Link className="button primary" href={accountLink}>Sign in to join the contest</Link>;
  if (!room || !reading) return <p role="status">{notice || "Loading contest…"}</p>;

  const elapsed = Math.max(0, tick - reading.receivedAt);
  const remaining = room.endsAt === null ? contest.durationMs : Math.max(0, room.endsAt - room.serverTime - elapsed);
  const finished = room.endsAt !== null && remaining === 0;
  const active = room.endsAt !== null && !finished;
  const seconds = Math.ceil(remaining / 1000);
  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return <div className="lesson-grid">
    <div className="lesson-stack">
      <section className="surface">
        <h2 ref={roomHeading} tabIndex={-1} aria-live="polite">{finished ? "Contest finished" : active ? "Contest in progress" : "Waiting for the host"}</h2>
        <p className="rehearsal-clock" role="timer" aria-label="Time remaining">{clock}</p>
        <div className="rehearsal-actions">
          {room.joined && !finished && <button type="button" className="button secondary" onClick={copyInvite}>Copy invite link</button>}
          {!room.joined && !finished && <button type="button" className="button primary" disabled={pending} onClick={() => act("join")}>Join contest</button>}
          {room.host && room.startsAt === null && <button type="button" className="button primary" disabled={pending} onClick={() => act("start")}>Start contest</button>}
        </div>
        <p role="status" className="account-feedback">{notice}</p>
      </section>
      {room.joined && <section className="surface">
        <h2>{finished ? "Upsolve the challenges" : "Challenges"}</h2>
        <ol className="contest-challenges">
          {contest.challenges.map(({ problemId, points }) => <li key={problemId}>
            <div><h3>{active || finished ? titles[problemId] : "Challenge"}</h3>
              <p>{points} points{room.standings.some(entry => entry.you && entry.solved.includes(problemId)) ? " · Accepted" : ""}</p></div>
            {active && <Link className="text-link" href={`/practice/${problemId}?sharedContest=${id}`}>Open <span className="sr-only">{titles[problemId]}</span></Link>}
            {finished && <Link className="text-link" href={`/practice/${problemId}`}>Review <span className="sr-only">{titles[problemId]}</span></Link>}
          </li>)}
        </ol>
      </section>}
    </div>
    {room.joined && <section className="surface">
      <h2>Standings</h2>
      <p>Points determine rank. Ties go to the lower total time to accepted submissions.</p>
      <ol className="contest-challenges">
        {room.standings.map(({ name, you, points }, index) => <li key={index}>
          <p className="standings-name"><strong>{index + 1}. {name}</strong>{you ? " · You" : ""}</p>
          <p>{points} points</p>
        </li>)}
      </ol>
    </section>}
  </div>;
}
