"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { lessons, recommendNext } from "@/lib/curriculum";
import { updateGuest, useGuest } from "@/lib/guest";
import { problems } from "@/lib/problems";
import { dailyChallenge, studyDay } from "@/lib/study-progress";

export function DailyPractice() {
  const guest = useGuest();
  const [date, setDate] = useState("");
  useEffect(() => {
    const refresh = () => setDate(studyDay(new Date()));
    const start = window.setTimeout(refresh, 0);
    const timer = window.setInterval(refresh, 60_000);
    return () => { window.clearTimeout(start); window.clearInterval(timer); };
  }, []);

  const next = recommendNext(guest.experience, guest.goal, guest.completed);
  const pinned = guest.daily?.date === date ? lessons.find(lesson => lesson.id === guest.daily?.lesson) : undefined;
  const choice = pinned ?? (date ? dailyChallenge(lessons, date, guest.completed, guest.solved, next?.stage ?? 0) : undefined);
  const lessonId = choice?.id;
  useEffect(() => {
    if (!date || !lessonId || pinned) return;
    updateGuest(profile => profile.daily?.date === date ? profile : { ...profile, daily: { date, lesson: lessonId } });
  }, [date, lessonId, pinned]);

  const problem = choice && problems.find(item => item.id === choice.problem);
  const solved = problem && guest.solved.includes(problem.id);
  return <section className="surface practice-transfer" aria-labelledby="daily-heading">
    <div><h2 id="daily-heading">Daily problem</h2>
      <p>{!date ? "Finding today’s challenge…" : problem ? problem.title : "You’ve solved every published challenge."}</p>
      {solved && <p className="success">Solved today’s problem.</p>}
    </div>
    {problem && <Link className="button secondary" href={`/practice/${problem.id}`}>{solved ? "Review daily problem" : "Open daily problem"}</Link>}
  </section>;
}
