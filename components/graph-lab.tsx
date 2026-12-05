"use client";

import { useState } from "react";
import { graphExperiments, graphLabFrames, parseLabGraph } from "@/lib/graph-lab";
import { LabPlayback, useLabPlayback } from "./lab-playback";

export function GraphLab() {
  const [mode, setMode] = useState<keyof typeof graphExperiments>("bfs");
  const [vertices, setVertices] = useState("5");
  const [source, setSource] = useState("0");
  const [edges, setEdges] = useState("0-1:2, 0-2:8, 1-2:3, 2-3:1");
  const [graph, setGraph] = useState(() => parseLabGraph(vertices, edges, source));
  const [error, setError] = useState("");
  const frames = graphLabFrames(mode, graph);
  const playback = useLabPlayback(frames.length);
  const frame = frames[playback.step];

  return <div className="lesson-grid">
    <div className="lesson-stack">
      <section className="surface">
        <h2>Set up a network</h2>
        <label>Graph algorithm<select value={mode} onChange={event => {
          setMode(event.target.value as keyof typeof graphExperiments);
          playback.seek(0);
        }}>{Object.entries(graphExperiments).map(([key, item]) => <option key={key} value={key}>{item.title}</option>)}</select></label>
        <form className="account-fields" onSubmit={event => {
          event.preventDefault();
          try {
            setGraph(parseLabGraph(vertices, edges, source));
            playback.seek(0);
            setError("");
          } catch (issue) {
            setError(issue instanceof Error ? issue.message : "Check the graph input.");
          }
        }}>
          <label>Vertex count<input inputMode="numeric" value={vertices} onChange={event => setVertices(event.target.value)}/></label>
          <label>Source vertex<input inputMode="numeric" value={source} onChange={event => setSource(event.target.value)}/></label>
          <label>Undirected edges<textarea value={edges} onChange={event => setEdges(event.target.value)} aria-describedby="graph-help" rows={2}/></label>
          <p id="graph-help">Use 0-1:3 for an edge of weight 3 between vertices 0 and 1.</p>
          <button type="submit" className="button secondary">Apply graph</button>
          {error && <p role="alert">{error}</p>}
        </form>
      </section>
      <section className="surface"><h2>Pseudocode</h2><ol className="experiment-code">
        {graphExperiments[mode].code.map((line, index) =>
          <li key={line} aria-current={frame.line === index ? "step" : undefined}>{line}</li>)}
      </ol></section>
    </div>
    <section className="surface">
      <h2>Graph state</h2>
      <ol className="experiment-values" aria-label="Vertices">
        {frame.scores.map((score, vertex) => <li key={vertex} data-current={frame.active === vertex} data-visited={frame.order.includes(vertex)}>
          <strong>v{vertex}</strong>{mode !== "spanning" && <small>{score ?? "—"}</small>}
        </li>)}
      </ol>
      <ul className="experiment-values" aria-label="Edges">
        {graph.edges.map(({u,v,weight}, index) => <li key={index} data-current={frame.edge === index} data-visited={frame.selected.includes(index)}>
          {u}–{v} <small>{weight}{frame.selected.includes(index) ? " · kept" : ""}</small>
        </li>)}
      </ul>
      {mode === "spanning" ? <p>Total weight {frame.total}</p> : <>
        <p>Visited · {frame.order.join(", ") || "None"}</p>
        {(mode === "bfs" || mode === "dfs") && <p>{mode === "bfs" ? "Queue" : "Call stack"} · {frame.frontier.join(", ") || "Empty"}</p>}
      </>}
      <p>Edges inspected · {frame.inspected}</p>
      <p aria-live={playback.playing ? "off" : "polite"}>{frame.message}</p>
      <LabPlayback playback={playback}/>
    </section>
  </div>;
}
