"use client";

import Link from "next/link";
import { LabPlayback, useLabPlayback } from "./lab-playback";
import { useState } from "react";
import { runStructure, structureLessons, structureOperations } from "@/lib/structure-experiments";

const sample = "add:4, add:8, peek, remove, add:2";
type Mode = keyof typeof structureLessons;

export function StructureLab() {
  const [mode, setMode] = useState<Mode>("stack");
  const [input, setInput] = useState(sample);
  const [applied, setApplied] = useState(sample);
  const [error, setError] = useState("");
  const frames = runStructure(mode, structureOperations(applied));
  const playback = useLabPlayback(frames.length);
  const { step, seek, playing } = playback;
  const frame = frames[step];
  const definition = structureLessons[mode];

  return <div className="lesson-grid">
    <div className="lesson-stack">
      <section className="surface">
        <h2>Set up an experiment</h2>
        <label>Data structure<select value={mode} onChange={event => {
          setMode(event.target.value as Mode);
          seek(0);
        }}>
          {Object.entries(structureLessons).map(([value, item]) => <option key={value} value={value}>{item.title}</option>)}
        </select></label>
        <form className="account-fields" onSubmit={event => {
          event.preventDefault();
          try {
            structureOperations(input);
            setApplied(input);
            seek(0);
            setError("");
          } catch (issue) {
            setError(issue instanceof Error ? issue.message : "Check the commands.");
          }
        }}>
          <label>Commands<input value={input} onChange={event => setInput(event.target.value)} aria-describedby="structure-help"/></label>
          <p id="structure-help">Separate add:4, remove, and peek commands with commas.</p>
          <button className="button secondary" type="submit">Apply commands</button>
          {error && <p role="alert">{error}</p>}
        </form>
        <Link className="text-link" href={`/learn/${definition.lesson}`}>Open the {definition.title.toLowerCase()} lesson</Link>
      </section>
      <section className="surface">
        <h2>Pseudocode</h2>
        <ol className="experiment-code">{["Initialize an empty structure", definition.add, definition.remove,
          `Read the ${definition.endpoint.toLowerCase()} value`].map((line, index) => (
          <li key={line} aria-current={index === frame.line ? "step" : undefined}>{line}</li>
        ))}</ol>
      </section>
    </div>
    <section className="surface">
      <h2>{definition.title} state</h2>
      <p>{definition.endpoint} · {frame.endpoint ?? "Empty"} · Size {frame.values.length} · Operations {step}</p>
      {frame.values.length ? <ol className="experiment-values" aria-label="Current values">
        {frame.values.map((value, index) => <li key={index}
          data-current={index === (mode === "stack" ? frame.values.length - 1 : 0)}>{value}</li>)}
      </ol> : <p>The structure is empty.</p>}
      <p aria-live={playing ? "off" : "polite"}>{frame.message}</p>
      <LabPlayback playback={playback}/>
    </section>
  </div>;
}
