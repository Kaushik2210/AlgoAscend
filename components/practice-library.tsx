"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { curriculumLevel, curriculumLevels } from "@/lib/study-progress";

type Challenge = {
  id: string;
  title: string;
  topic: string;
  description: string;
  lessonTitle: string;
  stage: number;
};

const pageSize = 18;

export function PracticeLibrary({ challenges, stages }: { challenges: Challenge[]; stages: string[] }) {
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("");
  const [level, setLevel] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const searchInput = useRef<HTMLInputElement>(null);
  const firstNewLink = useRef<HTMLAnchorElement>(null);
  const [firstNewId, setFirstNewId] = useState<string | null>(null);
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matching = challenges.filter(challenge => {
    if (stage !== "" && challenge.stage !== Number(stage)) return false;
    if (level && curriculumLevel(challenge.stage) !== level) return false;
    const searchable = [challenge.title, challenge.topic, challenge.lessonTitle, challenge.description, stages[challenge.stage]].join(" ").toLowerCase();
    return tokens.every(token => searchable.includes(token));
  });
  const shown = matching.slice(0, limit);

  useEffect(() => {
    if (firstNewId) firstNewLink.current?.focus();
  }, [firstNewId]);

  function resetPaging() {
    setLimit(pageSize);
    setFirstNewId(null);
  }

  return <section className="practice-library" aria-labelledby="challenge-library-heading">
    <h2 id="challenge-library-heading">Challenge library</h2>
    <div className="surface practice-filters" role="search" aria-label="Challenge filters">
      <label>Search challenges<input ref={searchInput} type="search" value={query} placeholder="Try Huffman or shortest path" onChange={event => {
        setQuery(event.target.value);
        resetPaging();
      }}/></label>
      <label>Curriculum stage<select value={stage} onChange={event => {
        setStage(event.target.value);
        resetPaging();
      }}>
        <option value="">All stages</option>
        {stages.map((title, index) => <option key={title} value={index}>{title}</option>)}
      </select></label>
      <label>Curriculum level<select value={level} onChange={event => {
        setLevel(event.target.value);
        resetPaging();
      }}>
        <option value="">All levels</option>
        {curriculumLevels.map(item => <option key={item}>{item}</option>)}
      </select></label>
      {(query || stage || level) && <button type="button" className="button secondary" onClick={() => {
        setQuery("");
        setStage("");
        setLevel("");
        resetPaging();
        searchInput.current?.focus();
      }}>Clear filters</button>}
    </div>
    <p className="practice-count" role="status">
      {matching.length ? `Showing ${shown.length} of ${matching.length} challenges` : "No matching challenges."}
    </p>
    <div className="feature-grid">
      {shown.map(challenge => <article className="feature challenge-card" key={challenge.id}>
        <div className="eyebrow">{challenge.topic}</div>
        <p>{curriculumLevel(challenge.stage)}</p>
        <h3>{challenge.title}</h3>
        <p>{challenge.description}</p>
        <Link ref={challenge.id === firstNewId ? firstNewLink : undefined} href={`/practice/${challenge.id}`}>
          Open challenge <span className="sr-only">{challenge.title}</span><ArrowRight size={16} aria-hidden="true"/>
        </Link>
      </article>)}
    </div>
    {matching.length > shown.length && <button className="button secondary practice-more" type="button" onClick={() => {
      setFirstNewId(matching[limit].id);
      setLimit(limit + pageSize);
    }}>Show more challenges</button>}
  </section>;
}
