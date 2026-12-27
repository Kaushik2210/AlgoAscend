"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, ChartNoAxesCombined, CheckCircle2, ChevronDown, ChevronRight, Circle, CircleDot, CodeXml, Compass, Map, MessagesSquare, RotateCcw, Search, Settings2, UserRound } from "lucide-react";
import { goals, languageNames, lessons, recommendNext, stages } from "@/lib/curriculum";
import { useGuest } from "@/lib/guest";
import { problems } from "@/lib/problems";
import { ProgressBackup } from "./progress-backup";
import styles from "./roadmap.module.css";

const shortcuts = [
  {href:"/learn/progress", label:"Progress dashboard", icon:ChartNoAxesCombined},
  {href:"/learn/paths", label:"Explore learning paths", icon:Map},
  {href:"/learn/interview", label:"Interview rehearsal", icon:MessagesSquare},
  {href:"/learn/translate", label:"Compare C, Python, and Java", icon:CodeXml},
  {href:"/learn/mentor", label:"Study with AlgoMentor", icon:BookOpenCheck},
  {href:"/review", label:"Review predictions and mistakes", icon:RotateCcw},
  {href:"/start", label:"Edit learning preferences", icon:Settings2},
  {href:"/account", label:"Learning account", icon:UserRound},
];

// Hydration is a one-time change from the server snapshot. No events to subscribe to.
const subscribeToHydration = () => () => {};

export function Roadmap({accountsEnabled}: {accountsEnabled: boolean}) {
  const filtersReady = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const guest = useGuest();
  const next = recommendNext(guest.experience, guest.goal, guest.completed);
  const [query, setQuery] = useState("");
  const [progress, setProgress] = useState("all");
  const search = useRef<HTMLInputElement>(null);
  const terms = query.trim().toLowerCase();
  const filtering = terms !== "" || progress !== "all";
  const completed = new Set(guest.completed);
  const solved = new Set(guest.solved);
  const opened = new Set(guest.openedLessons);
  const matches = lessons.filter(lesson => {
    const done = completed.has(lesson.id);
    if (progress === "completed" && !done) return false;
    if (progress === "unfinished" && done) return false;
    if (progress === "started" && (done || !opened.has(lesson.id))) return false;
    if (progress === "practice" && (!done || solved.has(lesson.problem))) return false;
    if (progress === "solved" && !solved.has(lesson.problem)) return false;
    return [lesson.title, lesson.objective, stages[lesson.stage], lesson.id].some(field => field.toLowerCase().includes(terms));
  });

  function clearFilters() {
    setQuery("");
    setProgress("all");
    search.current?.focus();
  }

  return <div className={styles.layout}>
    <aside className={`surface ${styles.recommendation}`} aria-labelledby="next-title">
      <div className="eyebrow"><Compass size={18} aria-hidden="true"/> UP NEXT {next && `· ${next.minutes} MIN`}</div>
      <h2 id="next-title">{next?.title ?? "Published path complete"}</h2>
      <p>{next?.objective ?? "Revisit the lab or try another language in practice."}</p>
      <Link className="button primary" href={next ? `/learn/${next.id}` : "/practice"}>{next ? "Open lesson" : "Open practice"} <ArrowRight size={17} aria-hidden="true"/></Link>
      <p className={styles.preferences}>{languageNames[guest.language]} · {goals[guest.goal]} · {guest.minutes} min/day</p>
      <progress value={completed.size} max={lessons.length} aria-label="Overall course progress"/>
      <p>{completed.size} of {lessons.length} published lessons complete.</p>
      <a className={`text-link ${styles.jump}`} href="#study-tools">Study tools and backup <ChevronDown size={16}/></a>
    </aside>

    <section className={styles.catalog} aria-labelledby="catalog-title">
      <div className={styles.title}>
        <h2 id="catalog-title">Lesson catalog</h2>
        <span>{stages.length} stages</span>
      </div>
      <div className={styles.filters}>
        <label><span className="sr-only">Search lessons</span>
          <Search size={18} aria-hidden="true"/>
          <input ref={search} type="search" disabled={!filtersReady} value={query} placeholder="Search lessons or topics" onChange={event => setQuery(event.target.value)}/>
        </label>
        <select aria-label="Lesson progress" disabled={!filtersReady} value={progress} onChange={event => setProgress(event.target.value)}>
          <option value="all">All progress</option>
          <option value="unfinished">Unfinished</option>
          <option value="started">In progress</option>
          <option value="completed">Completed</option>
          <option value="practice">Ready for practice</option>
          <option value="solved">Challenge solved</option>
        </select>
      </div>
      <div className={styles.results}>
        <p role="status">{matches.length ? `${matches.length} ${matches.length === 1 ? "lesson" : "lessons"}` : "No lessons match these filters."}</p>
        {filtering && <button type="button" onClick={clearFilters}>Clear filters</button>}
      </div>
      {!matches.length && <p className={styles.empty}>Try a broader topic or switch back to all progress.</p>}

      {stages.map((stage, index) => {
        const available = matches.filter(lesson => lesson.stage === index);
        if (!available.length) return null;
        const done = available.filter(lesson => completed.has(lesson.id)).length;
        return <details className={styles.stage} key={`${index}-${progress}-${terms}`} open={filtering || index === (next?.stage ?? 0)}>
          <summary>
            <span className={styles.number}>{String(index).padStart(2, "0")}</span>
            <span>{stage}</span>
            <span className={styles.count}>{done} / {available.length}<span className="sr-only"> completed</span></span>
            <ChevronDown aria-hidden="true" size={18}/>
          </summary>
          <ul>{available.map(lesson => {
            const complete = completed.has(lesson.id);
            const active = opened.has(lesson.id);
            const practiced = solved.has(lesson.problem);
            const Icon = complete ? CheckCircle2 : active ? CircleDot : Circle;
            const status = practiced ? "Challenge solved" : complete ? "Ready for practice" : active ? "In progress" : "";
            return <li key={lesson.id}>
              <Link href={`/learn/${lesson.id}`}>
                <Icon size={18} aria-hidden="true" className={complete ? "success" : active ? styles.active : styles.pending}/>
                <span>{lesson.title}</span>
                <span className={styles.meta}>
                  {complete && <span className="sr-only">Lesson complete</span>}
                  {status && <span className={practiced ? "success" : styles.active}>{status}</span>}
                  <span>{lesson.minutes} min</span>
                </span>
              </Link>
              <Link href={`/practice/${lesson.problem}`} className={styles.practice} title={`Practice ${lesson.title}`} aria-label={`Practice ${lesson.title}`}><CodeXml aria-hidden="true" size={18}/></Link>
            </li>;
          })}</ul>
        </details>;
      })}
    </section>

    <div id="study-tools" className={`lesson-stack ${styles.tools}`} tabIndex={-1}>
      <section className="surface">
        <h2>Study tools</h2>
        <p>{solved.size} of {problems.length} challenges solved</p>
        {shortcuts.map(({href, label, icon:Icon}) => href === "/account" && !accountsEnabled ? null :
          <Link key={href} href={href}><Icon size={18} aria-hidden="true"/>{label}<ChevronRight size={16} aria-hidden="true"/></Link>)}
      </section>
      <ProgressBackup/>
    </div>
  </div>;
}
