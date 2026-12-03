"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { contest, contestScore, remainingTime, startRound } from "@/lib/contest";
import { updateGuest, useGuest } from "@/lib/guest";

export function ContestRoom({ titles }: { titles: Record<string, string> }) {
  const { contestRound: round } = useGuest();
  const startedAt = round?.startedAt;
  const [now, setNow] = useState<number | null>(null);
  const roundHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (startedAt === undefined) return;
    const syncClock = () => {
      const current = Date.now();
      setNow(current);
      if (current >= startedAt + contest.durationMs) window.clearInterval(tick);
    };
    const initial = window.setTimeout(syncClock, 0);
    const tick = window.setInterval(syncClock, 1000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(tick);
    };
  }, [startedAt]);

  const ready = !round || now !== null;
  const remaining = round && now !== null ? remainingTime(round, now) : contest.durationMs;
  const active = ready && round !== null && remaining > 0;
  const finished = ready && round !== null && remaining === 0;
  const seconds = Math.ceil(remaining / 1000);
  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const maxPoints = contest.challenges.reduce((sum, challenge) => sum + challenge.points, 0);

  function begin() {
    const startedAt = Date.now();
    roundHeading.current?.focus();
    setNow(startedAt);
    updateGuest(profile => {
      if (profile.contestRound && remainingTime(profile.contestRound, startedAt) > 0) return profile;
      return { ...profile, contestRound: startRound(crypto.randomUUID(), startedAt) };
    });
  }

  return <div className="lesson-grid">
    <section className="surface rehearsal-session" aria-labelledby="round-heading">
      <h2 id="round-heading" ref={roundHeading} tabIndex={-1}>Your round</h2>
      <p className="rehearsal-clock" role="timer" aria-label="Time remaining">{clock}</p>
      <p role="status">{finished ? "Time is up. Review the challenges to upsolve." : ""}</p>
      <p><strong>{contestScore(round)} / {maxPoints} points</strong></p>
      <p>Each challenge scores once if the judge accepts it before time runs out. Your round and score are saved in this browser.</p>
      {ready && !active && <button className="button primary" type="button" onClick={begin}>
        {finished ? "Start a new round" : "Start 25-minute round"}
      </button>}
    </section>
    <section className="surface" aria-labelledby="challenge-heading">
      <h2 id="challenge-heading">{finished ? "Upsolve the challenges" : "Challenges"}</h2>
      {!round && <p>Start the clock to open the challenges.</p>}
      <ol className="contest-challenges">
        {contest.challenges.map(({ problemId, points }, index) => {
          const accepted = round && Object.hasOwn(round.solvedAt, problemId);
          return <li key={problemId}>
            <div>
              <h3>{index + 1}. {ready && round ? titles[problemId] : "Challenge"}</h3>
              <p>{points} points{accepted && " · Accepted"}</p>
            </div>
            {active && <Link className="text-link" href={`/practice/${problemId}?round=${round.id}`}>Open <span className="sr-only">{titles[problemId]}</span><ArrowRight size={16} aria-hidden="true"/></Link>}
            {finished && <Link className="text-link" href={`/practice/${problemId}`}>Review <span className="sr-only">{titles[problemId]}</span><ArrowRight size={16} aria-hidden="true"/></Link>}
          </li>;
        })}
      </ol>
    </section>
  </div>;
}
