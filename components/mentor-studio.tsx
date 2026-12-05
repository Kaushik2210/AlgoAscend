"use client";

import Link from "next/link";
import { useState } from "react";
import { MentorPanel } from "./mentor-panel";
import { languageNames } from "@/lib/curriculum";
import { currentProgressScope, updateGuest, useGuest } from "@/lib/guest";
import { emptyMetrics, recordPracticeHelp } from "@/lib/practice-metrics";
import type { Language } from "@/lib/curriculum";
import type { Problem } from "@/lib/problems";

export function MentorStudio({topics, hosted}: { topics:Problem[]; hosted:boolean }) {
  const guest = useGuest();
  const [selected,setSelected] = useState(0);
  const [language,setLanguage] = useState<Language|null>(null);
  const problem = topics[selected];
  return <div className="lesson-grid">
    <section className="surface">
      <h2>Choose what to study</h2>
      <div className="account-fields">
        <label>Tutor topic<select value={selected} onChange={event=>setSelected(Number(event.target.value))}>
          {topics.map((topic,index)=><option key={topic.id} value={index}>{topic.topic}</option>)}
        </select></label>
        <label>Tutor language<select value={language ?? guest.language} onChange={event=>setLanguage(event.target.value as Language)}>
          {Object.entries(languageNames).map(([id,name])=><option key={id} value={id}>{name}</option>)}
        </select></label>
      </div>
      <Link className="text-link" href={`/learn/${problem.lesson}`}>Open the lesson</Link>
      <p>{problem.description}</p>
      <Link className="text-link" href={`/practice/${problem.id}`}>Open the coding challenge</Link>
    </section>
    <MentorPanel key={problem.id} available={hosted} problem={problem} language={language ?? guest.language} onHelp={()=>{
      const scope=currentProgressScope();
      updateGuest(profile=>({...profile,practiceMetrics:recordPracticeHelp(profile.practiceMetrics ?? emptyMetrics,problem.id,false)}),scope);
    }}/>
  </div>;
}
