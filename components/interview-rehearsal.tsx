"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useRef, useState } from "react";
import { InterviewClock, useInterviewRound, type Format } from "./interview-clock";

const prompts = {
  setback: { label: "A setback", question: "Tell me about a time a project fell short. What did you do next?" },
  feedback: { label: "Difficult feedback", question: "Tell me about difficult feedback you received and what changed after you acted on it." },
  disagreement: { label: "A disagreement", question: "Tell me about a disagreement on a team. How did you work through it?" },
  tradeoff: { label: "A trade-off", question: "Describe a time you traded scope, speed, or quality. How did you make and communicate the decision?" },
} as const;
type Prompt = keyof typeof prompts;

export function InterviewRehearsal({mocks}: {mocks: {id: string; title: string; problem: string; topic:string}[]}) {
  const clock = useInterviewRound();
  const {format} = clock.round;
  const [topic,setTopic] = useState("");
  const [query,setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const topics = Array.from(new Set(mocks.map(mock=>mock.topic))).sort();
  const matches = mocks.filter(mock=>
    (!topic || mock.topic === topic) &&
    (mock.title + " " + mock.topic).toLowerCase().includes(query.trim().toLowerCase())
  );
  const [prompt, setPrompt] = useState<Prompt>("setback");
  const [drafts, setDrafts] = useState<Partial<Record<Prompt, string>>>({});

  return <div className="lesson-grid rehearsal-grid">
    <section className="surface rehearsal-session" aria-labelledby="rehearsal-session-title">
      <h2 id="rehearsal-session-title">Practice session</h2>
      <label>Rehearsal format
        <select value={format} onChange={event => clock.changeFormat(event.target.value as Format)}>
          <option value="coding">Coding mock · 30 minutes</option>
          <option value="technical">Technical round · 45 minutes</option>
          <option value="behavioral">Behavioral answer · 2 minutes</option>
        </select>
      </label>
      <InterviewClock {...clock} showPlan/>
    </section>
    {format !== "behavioral" ? <section className="surface" aria-labelledby="coding-rehearsal-title">
      <h2 id="coding-rehearsal-title">{format === "technical" ? "Technical round" : "Coding mock"}</h2>
      <p>Choose a challenge and code in C, Python or Java. The editor opens in a new tab and shares this timer.</p>
      <div className="mock-filters">
        <label>Search challenges<input type="search" ref={search} value={query} onChange={event=>setQuery(event.target.value)}/></label>
        <label>Challenge topic<select value={topic} onChange={event=>setTopic(event.target.value)}>
          <option value="">All topics</option>
          {topics.map(name=><option key={name}>{name}</option>)}
        </select></label>
      </div>
      <div className="mock-count">
        <span aria-live="polite" aria-atomic="true">{matches.length ? `${matches.length} of ${mocks.length} challenges` : "No challenges match these filters."}</span>
        {(topic || query) && <button className="text-link" type="button" onClick={()=>{
          setTopic("");
          setQuery("");
          search.current?.focus();
        }}>Clear filters</button>}
      </div>
      {matches.length > 0 && <><ul className="rehearsal-links mock-list" aria-label="Interview challenges">{matches.map(mock => <li key={mock.id}>
        <span>{mock.topic}</span>
        <Link href={`/practice/${mock.problem}`} target="_blank" rel="noopener noreferrer">
          <span className="sr-only">Coding mock: </span>
          <strong>{mock.title.replace(/^Coding mock: /,"")}</strong>
          <ExternalLink size={18} aria-hidden="true"/>
        </Link>
      </li>)}</ul>
      <details>
        <summary>Review the worked solutions</summary>
        <ul className="rehearsal-links">{matches.map(mock => <li key={mock.id}>
          <Link className="text-link" href={`/learn/${mock.id}`}>{mock.title}</Link>
        </li>)}</ul>
      </details></>}
    </section> : <section className="surface rehearsal-answer" aria-labelledby="behavioral-rehearsal-title">
      <h2 id="behavioral-rehearsal-title">Behavioral answer</h2>
      <label>Behavioral prompt
        <select value={prompt} onChange={event => setPrompt(event.target.value as Prompt)}>
          {Object.entries(prompts).map(([id, value]) => <option key={id} value={id}>{value.label}</option>)}
        </select>
      </label>
      <p className="rehearsal-question">{prompts[prompt].question}</p>
      <label>Your practice notes
        <textarea rows={5} maxLength={1200} value={drafts[prompt] ?? ""} onChange={event => {
          const value = event.target.value;
          setDrafts(previous => ({...previous, [prompt]: value}));
        }}/>
      </label>
      <details>
        <summary>Review your answer with STAR</summary>
        <ol className="rehearsal-steps">
          <li><strong>Situation.</strong> Give the context in one or two sentences.</li>
          <li><strong>Task.</strong> State what you were responsible for.</li>
          <li><strong>Action.</strong> Explain what you did and why.</li>
          <li><strong>Result.</strong> Describe the outcome and what you learned.</li>
        </ol>
      </details>
    </section>}
  </div>;
}
