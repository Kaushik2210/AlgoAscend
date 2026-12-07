"use client";

import Link from "next/link";
import { useState } from "react";
import { languageNames } from "@/lib/curriculum";
import type { Language } from "@/lib/curriculum";

type Example = { id:string; title:string; code:Record<Language,string>; invariant:string };
const notes: Record<Language,string> = {
  c: "Watch the declared types and array bounds. Console examples read and write through stdio.",
  python: "Use indentation to identify each block. Built-in lists carry their length and integers grow as needed.",
  java: "Follow the enclosing class, explicit types, and array length. Console examples write through System.out.",
};

export function CodeTranslator({ examples }: { examples: Example[] }) {
  const [index, setIndex] = useState(0);
  const [left, setLeft] = useState<Language>("c");
  const [right, setRight] = useState<Language>("python");
  const example = examples[index];
  return <div className="lesson-stack">
    <section className="surface">
      <h2>Choose an example</h2>
      <label>Algorithm<select value={index} onChange={event => setIndex(Number(event.target.value))}>
        {examples.map((item,index) => <option key={item.id} value={index}>{item.title}</option>)}
      </select></label>
      <p>{example.invariant}</p>
      <Link className="text-link" href={`/learn/${example.id}`}>Open the full lesson</Link>
    </section>
    <div className="lesson-grid">{([{label:"First language", language:left,set:setLeft}, {label:"Second language",language:right,set:setRight}]).map(pane =>
      <section key={pane.label} className="surface">
        <h2>{languageNames[pane.language]}</h2>
        <label>{pane.label}<select value={pane.language} onChange={event => pane.set(event.target.value as Language)}>
          {Object.entries(languageNames).map(([value,name]) => <option key={value} value={value}>{name}</option>)}
        </select></label>
        <p>{notes[pane.language]}</p>
        <pre tabIndex={0}><code>{example.code[pane.language]}</code></pre>
      </section>)}</div>
  </div>;
}
