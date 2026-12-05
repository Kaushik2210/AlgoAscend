"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { languageNames, lessons } from "@/lib/curriculum";
import { useGuest } from "@/lib/guest";
import { learningPaths, pathStatus } from "@/lib/learning-paths";
import type { LearningPath } from "@/lib/learning-paths";
import { dueReviews } from "@/lib/revision";

const titles = new Map(lessons.map(item=>[item.id,item.title]));

export function LearningPathMap() {
  const guest = useGuest();
  const [chosen,setChosen] = useState<LearningPath|null>(null);
  const [now,setNow] = useState<number|null>(null);
  const path = chosen ?? (guest.goal==="interviews" || guest.goal==="placement" ? "interviews"
    : guest.goal==="contests" || guest.goal==="advanced" ? "contests" : "foundations");
  const {nodes} = learningPaths[path];
  const completed = new Set(guest.completed);
  const seen = new Set([...(guest.openedLessons ?? []),...Object.keys(guest.reviews)]);
  const due = new Set(now===null?[]:dueReviews(guest.reviews,now).map(([id])=>id));
  useEffect(()=>{
    const update = ()=>setNow(Date.now());
    const start = window.setTimeout(update,0);
    const timer = window.setInterval(update,60_000);
    return ()=>{window.clearTimeout(start);window.clearInterval(timer);};
  },[]);

  return <div className="lesson-grid">
    <section className="surface">
      <h2>Path preferences</h2>
      <label>Learning path<select value={path} onChange={event=>setChosen(event.target.value as LearningPath)}>
        {Object.entries(learningPaths).map(([key,item])=><option key={key} value={key}>{item.title}</option>)}
      </select></label>
      <p>Current language · {languageNames[guest.language]}</p>
      <div className="rehearsal-actions account-actions">{Object.entries(languageNames).map(([key,name])=>
        <Link key={key} href={`/start?language=${key}`} className="button secondary">Study in {name}</Link>)}</div>
    </section>
    <section className="surface">
      <h2>{learningPaths[path].title}</h2>
      <p>Open any lesson. Preparation links give you a starting point when a topic is unfamiliar.</p>
      <ol className="study-stages account-actions">{nodes.map(({id,requires})=><li key={id}>
        <Link className="text-link" href={`/learn/${id}`}>{titles.get(id)}</Link>
        <small>{pathStatus(id,requires,completed,seen,due)}</small>
        {requires.length>0 && <p>Prepare with {requires.map((item,index)=><span key={item}>{index>0?", ":""}
          <Link className="text-link" href={`/learn/${item}`}>{titles.get(item)}</Link></span>)}</p>}
      </li>)}</ol>
    </section>
  </div>;
}
