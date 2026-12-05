"use client";

import { useState } from "react";
import { indexExamples, segmentFrames, trieFrames } from "@/lib/index-experiments";
import type { IndexMode } from "@/lib/index-experiments";
import { parseValues } from "@/lib/trace";
import { LabPlayback, useLabPlayback } from "./lab-playback";

export function IndexLab() {
  const [mode,setMode] = useState<IndexMode>("trie");
  const [values,setValues] = useState(indexExamples.segment.values);
  const [commands,setCommands] = useState(indexExamples.trie.commands);
  const [frames,setFrames] = useState(() => trieFrames(indexExamples.trie.commands));
  const [error,setError] = useState("");
  const playback = useLabPlayback(frames.length);
  const {guide,rules} = indexExamples[mode];
  const frame = frames[playback.step];

  return <div className="lesson-grid">
    <div className="lesson-stack">
      <section className="surface">
        <h2>Set up an index</h2>
        <label>Index structure<select value={mode} onChange={event => {
          const next = event.target.value as IndexMode;
          const setup = indexExamples[next];
          setMode(next);
          setCommands(setup.commands);
          setValues(indexExamples.segment.values);
          setFrames(next === "trie" ? trieFrames(setup.commands) : segmentFrames(parseValues(setup.values),setup.commands));
          playback.seek(0);
          setError("");
        }}>{Object.entries(indexExamples).map(([key,item]) => <option key={key} value={key}>{item.title}</option>)}</select></label>
        <form className="account-fields" onSubmit={event => {
          event.preventDefault();
          try {
            setFrames(mode === "trie" ? trieFrames(commands) : segmentFrames(parseValues(values),commands));
            playback.seek(0);
            setError("");
          } catch (issue) {
            setError(issue instanceof Error ? issue.message : "Check the commands.");
          }
        }}>
          {mode === "segment" && <label>Segment values<input value={values} onChange={event => setValues(event.target.value)}/></label>}
          <label>Index commands<textarea rows={3} value={commands} onChange={event => setCommands(event.target.value)} aria-describedby="index-help"/></label>
          <p id="index-help">{guide}</p>
          <button className="button secondary" type="submit">Apply index commands</button>
          {error && <p role="alert">{error}</p>}
        </form>
      </section>
      <section className="surface"><h2>Pseudocode</h2><ol className="experiment-code">
        {rules.map((item,index) => <li key={item} aria-current={frame.line===index?"step":undefined}>{item}</li>)}
      </ol></section>
    </div>
    <section className="surface">
      <h2>Index state</h2>
      <ol aria-label="Index nodes" className="experiment-values">{frame.entries.map(entry =>
        <li key={entry.key} data-current={frame.active.includes(entry.key)}><strong>{entry.label}</strong><span>{entry.value}</span></li>)}
      </ol>
      <p>{mode === "trie" ? "Character steps" : "Nodes used"} · {frame.operations}</p>
      <p aria-live={playback.playing ? "off" : "polite"}>{frame.message}</p>
      <LabPlayback playback={playback}/>
    </section>
  </div>;
}
