"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { goals, languageNames, lessons, recommendNext, stages } from "@/lib/curriculum";
import { contestScore, soloFormat } from "@/lib/contest";
import { updateGuest, useGuest } from "@/lib/guest";
import { emptyMetrics } from "@/lib/practice-metrics";
import { dueReviews } from "@/lib/revision";
import { curriculumLevel, curriculumLevels, studyWeek } from "@/lib/study-progress";

export function StudyDashboard() {
  const guest = useGuest();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const start = window.setTimeout(refresh, 0);
    const timer = window.setInterval(refresh, 60_000);
    return () => { window.clearTimeout(start); window.clearInterval(timer); };
  }, []);

  const completed = new Set(guest.completed);
  const solved = new Set(guest.solved);
  const lessonCount = lessons.filter(item => completed.has(item.id)).length;
  const solveCount = lessons.filter(item => solved.has(item.problem)).length;
  const next = recommendNext(guest.experience, guest.goal, guest.completed);
  const week = now === null ? [] : studyWeek(new Date(now));
  const hasActivity = week.some(day => guest.activity[day]);
  const reviews = now === null ? [] : dueReviews(guest.reviews, now);
  const mistakes = Object.values(guest.mistakes);
  const points = lessonCount * 10 + solveCount * 20;
  const metrics = guest.practiceMetrics ?? emptyMetrics;
  const firstSolves = Object.values(metrics.firstSolves);
  const independent = firstSolves.filter(outcome => outcome === "independent").length;
  const thisWeekSolves = week.reduce((count,day) => count + (guest.activity[day]?.solves ?? 0),0);
  const activeDays = week.filter(day => guest.activity[day]).length;
  const categories = new Map<string,number>();
  for (const entry of mistakes) categories.set(entry.category,(categories.get(entry.category) ?? 0) + 1);

  return <div className="study-dashboard">
    <section className="surface study-summary">
      <h2>Learning path</h2>
      <p>{languageNames[guest.language]} · {goals[guest.goal]} · {guest.minutes} min/day planned</p>
      <dl><div><dt>Lessons complete</dt><dd>{lessonCount} / {lessons.length}</dd></div>
        <div><dt>Challenges solved</dt><dd>{solveCount} / {lessons.length}</dd></div>
        <div><dt>Reviews due</dt><dd>{reviews.length}</dd></div>
        <div><dt>Mistake notes</dt><dd>{mistakes.length}</dd></div></dl>
      {next && <Link className="text-link" href={`/learn/${next.id}`}>Next lesson · {next.title}</Link>}
    </section>
    <div className="lesson-grid">
      <div className="lesson-stack">
        <section className="surface">
          <h2>Last seven days</h2>
          {hasActivity ? <ol className="study-days">{week.map(day => {
            const counts = guest.activity[day];
            const total = counts ? counts.lessons + counts.solves + counts.reviews : 0;
            return <li key={day} data-active={total > 0}>
              <time dateTime={day}>{day.slice(5).replace("-", "/")}</time>
              <strong aria-label={`${total} actions`}>{total}</strong>
              <span className="sr-only">{counts ? `${counts.lessons} completed, ${counts.solves} solved, ${counts.reviews} reviewed` : "No activity"}</span>
            </li>;
          })}</ol> : <p>Complete a lesson, submit a correct solution, or answer a review to start recording activity in this browser.</p>}
          {hasActivity && <p>Counts include lesson completions, challenge solves, and prediction reviews.</p>}
        </section>
        <section className="surface">
          <h2>Revision and contests</h2>
          {categories.size > 0 && <ul>{[...categories].sort((a,b)=>b[1]-a[1]).map(([name,count]) =>
            <li key={name}>{name} · {count}</li>)}</ul>}
          <p>{reviews.length ? `${reviews.length} reviews ready to revisit.` : "You’re caught up on scheduled reviews."}</p>
          <Link className="text-link" href="/review">Open revision and mistakes</Link>
          <p>{guest.contestRound ? `Latest ${soloFormat(guest.contestRound.format).title} score ${contestScore(guest.contestRound)} / ${soloFormat(guest.contestRound.format).challenges.reduce<number>((sum, item) => sum + item.points, 0)}` : "Your first Signal Sprint round will appear here."}</p>
          {!!guest.bestSprintScore && <p>Personal best · {guest.bestSprintScore} points</p>}
          <Link className="text-link" href="/practice/contests">Open Signal Sprint</Link>
        </section>
        <section className="surface">
          <h2>Practice habits</h2>
          {Object.keys(metrics.byLanguage).length ? <ul>{Object.entries(languageNames).map(([id,name]) => {
            const sample = metrics.byLanguage[id as keyof typeof metrics.byLanguage];
            return sample && <li key={id}>{name} · {sample.accepted} accepted / {sample.attempts} {sample.attempts===1?"submission":"submissions"}</li>;
          })}</ul> : <p>Submit a challenge to start recording language practice.</p>}
          <h3>Challenges solved by curriculum level</h3>
          <ul>{curriculumLevels.map(level => {
            const group = lessons.filter(lesson => curriculumLevel(lesson.stage) === level);
            return <li key={level}>{level} · {group.filter(lesson => solved.has(lesson.problem)).length} / {group.length}</li>;
          })}</ul>
          <p>{metrics.hints} {metrics.hints===1?"hint":"hints"} revealed in this browser.</p>
          {firstSolves.length>0 && <p>{independent} of {firstSolves.length} recorded first solves used no workspace help.</p>}
        </section>
        <section className="surface">
          <h2>Milestones</h2>
          <label className="study-toggle"><input type="checkbox" checked={guest.showMilestones ?? false}
            onChange={event => updateGuest(profile => ({ ...profile, showMilestones: event.target.checked }))}/> Show points and milestones</label>
          {guest.showMilestones && <><p>Level {Math.floor(points / 100) + 1} · {points} XP</p>
            <p>Weekly challenge · {thisWeekSolves} / 3 new solves · {activeDays} active days</p>
            <ul><li>{lessonCount ? "Earned" : "Locked"} · First lesson</li>
              <li>{solveCount ? "Earned" : "Locked"} · First accepted challenge</li>
              <li>{lessonCount >= 10 ? "Earned" : "Locked"} · Ten lessons completed</li></ul>
            <p>Earn 10 XP per completed lesson and 20 XP per solved challenge.</p></>}
        </section>
      </div>
      <section className="surface">
        <h2>Progress by stage</h2>
        <ol className="study-stages">{stages.map((stage, index) => {
          const group = lessons.filter(lesson => lesson.stage === index);
          const done = group.filter(lesson => completed.has(lesson.id)).length;
          const practice = group.filter(lesson => solved.has(lesson.problem)).length;
          return <li key={stage}><span>{stage}</span>
            <progress aria-label={`${stage} lessons complete`} max={group.length} value={done}/>
            <small>{done} / {group.length} lessons · {practice} solved</small>
          </li>;
        })}</ol>
      </section>
    </div>
  </div>;
}
