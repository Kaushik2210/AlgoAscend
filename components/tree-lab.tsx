"use client";

import { useState } from "react";
import { parseTreeCommands, treeFrames, treeModes } from "@/lib/tree-lab";
import type { TreeMode } from "@/lib/tree-lab";
import { LabPlayback, useLabPlayback } from "./lab-playback";

export function TreeLab() {
  const [mode, setMode] = useState<TreeMode>("bst");
  const [input, setInput] = useState(treeModes.bst.sample as string);
  const [commands, setCommands] = useState(() => parseTreeCommands("bst", treeModes.bst.sample));
  const [error, setError] = useState("");
  const frames = treeFrames(mode,commands);
  const playback = useLabPlayback(frames.length);
  const frame = frames[playback.step];

  return <div className="lesson-grid">
    <div className="lesson-stack">
      <section className="surface">
        <h2>Set up a tree</h2>
        <label>Tree structure<select value={mode} onChange={event => {
          const next = event.target.value as TreeMode;
          setMode(next);
          setInput(treeModes[next].sample);
          setCommands(parseTreeCommands(next,treeModes[next].sample));
          playback.seek(0);
          setError("");
        }}>{Object.entries(treeModes).map(([key, definition]) => <option key={key} value={key}>{definition.title}</option>)}</select></label>
        <form className="account-fields" onSubmit={event => {
          event.preventDefault();
          try {
            setCommands(parseTreeCommands(mode, input));
            playback.seek(0);
            setError("");
          } catch (issue) {
            setError(issue instanceof Error ? issue.message : "Check the commands.");
          }
        }}>
          <label>Tree commands<textarea value={input} onChange={event => setInput(event.target.value)} rows={3} aria-describedby="tree-command-help"/></label>
          <p id="tree-command-help">{mode === "heap" ? "Use add:4 and pop." : mode === "avl"
            ? "Use add:4, preorder, inorder, and postorder." : "Use add:4, remove:4, preorder, inorder, and postorder."}</p>
          <button className="button secondary" type="submit">Apply tree commands</button>
          {error && <p role="alert">{error}</p>}
        </form>
      </section>
      <section className="surface"><h2>Pseudocode</h2><ol className="experiment-code">
        {treeModes[mode].lines.map((line,index) => <li key={line} aria-current={frame.line === index ? "step" : undefined}>{line}</li>)}
      </ol></section>
    </div>
    <section className="surface">
      <h2>Tree state</h2>
      {frame.levels.length ? frame.levels.map((level, index) => <ol key={index} className="experiment-values" aria-label={`Depth ${index}`}>
        {level.map((value,i) => <li key={i} data-current={value === frame.active}>{value}</li>)}
      </ol>) : <p>The tree is empty.</p>}
      {!!frame.branches.length && <p>Parent → children · {frame.branches.join(" · ")}</p>}
      <p>Operation · {frame.operation}{frame.visited.length ? ` · Visited ${frame.visited.join(", ")}` : ""}</p>
      <p aria-live={playback.playing ? "off" : "polite"}>{frame.message}</p>
      <LabPlayback playback={playback}/>
    </section>
  </div>;
}
