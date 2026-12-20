"use client";

import { useState } from "react";
import type { LessonGraph } from "@/lib/lesson-graphs";
import styles from "./graph-steps.module.css";

export function GraphSteps({graph, index}: {graph: LessonGraph; index:number}) {
  const [selected, select] = useState<string | null>(null);
  const frame = graph.frames[index];
  const dashedLabel = graph.dashedLabel ?? "excluded";
  const edges = graph.edges.slice(0, frame.count ?? graph.edges.length).map(([a,b,original,both], i) => {
    const weight = frame.weights?.[i] ?? original;
    const [from,to] = frame.reverse ? [b,a] : [a,b];
    const rejected = frame.rejected?.includes(i);
    const highlighted = frame.via.includes(i);
    const directed = frame.oneWay?.includes(i) ?? graph.directed;
    const symbol = both ? "↔" : directed ? "→" : "–";
    const status = rejected ? ` (${dashedLabel})` : "";
    const label = `${from} ${symbol} ${to}${weight === undefined ? "" : ` (${weight})`}${status}`;
    return {from,to,both,directed,weight,label,rejected,highlighted};
  });
  const incident = edges.filter(edge => edge.from === selected || edge.to === selected);
  const value = selected !== null ? frame.values?.[graph.labels.indexOf(selected)] : undefined;
  const metric = frame.metric ?? graph.metric;
  const destination = metric === "Distance" || metric?.startsWith("Cost from ");
  const reading = value === "·" ? "not reached" : value === "—" ? "unavailable" : value;
  return <div className={styles.graph} role="group" aria-label="Interactive graph">
    <div className={styles.stage}>
      <svg viewBox="0 0 340 200" role="img" aria-label={`${frame.note} Edges: ${edges.map(e=>e.label).join(", ") || "none"}.`}>
        {edges.map(({from,to,both,directed,highlighted,rejected},i) => {
          const [x1,y1] = graph.points[graph.labels.indexOf(from)];
          const [x2,y2] = graph.points[graph.labels.indexOf(to)];
          const length = Math.hypot(x2-x1,y2-y1);
          const angle = Math.atan2(y2-y1,x2-x1)*180/Math.PI;
          // Separate opposite directed edges when each carries its own cost.
          const offset = edges.some(edge=>edge.to === from && edge.from === to) ? 10 : 0;
          const inset = offset ? 21 : 23;
          const arrow = "M0 0 l-10 -5 v10 Z";
          return <g key={i} className={rejected ? styles.rejected : highlighted ? styles.via : styles.edge}>
            <g transform={`translate(${x1} ${y1}) rotate(${angle}) translate(0 ${offset})`}>
              <line x1={inset} x2={length-inset} stroke="currentColor" strokeWidth={highlighted || rejected ? 4 : 2} strokeDasharray={rejected ? "6 4" : undefined}/>
              {directed && <path d={arrow} transform={`translate(${length-inset} 0)`}/>}
              {both && <path d={arrow} transform={`translate(${inset} 0) rotate(180)`}/>}
            </g>
          </g>;
        })}
        {edges.map(({from,to,weight},i)=>{
          if(weight === undefined) return null;
          const [a,b] = graph.points[graph.labels.indexOf(from)];
          const [c,d] = graph.points[graph.labels.indexOf(to)];
          const length = Math.hypot(c-a,d-b);
          const offset = edges.some(edge=>edge.to === from && edge.from === to) ? 17 : 0;
          return <g key={i} transform={`translate(${(a+c)/2-offset*(d-b)/length} ${(b+d)/2+offset*(c-a)/length})`}>
            <rect x="-14" y="-12" width="28" height="24" rx="6" className={styles.weight}/>
            <text textAnchor="middle" y="6">{weight}</text>
          </g>;
        })}
        {graph.labels.map((label,i)=>{
          const [x,y] = graph.points[i];
          return <g key={label} transform={`translate(${x} ${y})`} className={frame.focus.includes(label) ? styles.active : styles.vertex}>
            {selected===label && <circle r="29" className={styles.ring}/>}
            <circle r="23"/>
            <text textAnchor="middle" y={frame.values ? -2 : 6}>{label}</text>
            {frame.values && <text textAnchor="middle" y="16" className={styles.metric}>{frame.values[i]}</text>}
          </g>;
        })}
      </svg>
      {graph.labels.map((label,i)=><button key={label} type="button" aria-label={`Inspect vertex ${label}`}
        aria-pressed={selected === label} style={{left:`${graph.points[i][0]/3.4}%`,top:`${graph.points[i][1]/2}%`}}
        onClick={()=>select(selected===label ? null : label)}/>)}
    </div>
    <div className={styles.key}>
      <span>Focus{frame.focus.length ? ` · ${frame.focus.join(", ")}` : " · entire graph"}</span>
      {metric && <span>{metric} below vertex</span>}
      {frame.oneWay && <span>Arrows mark one-way roads</span>}
      {!!frame.rejected?.length && <span>Dashed · {dashedLabel}</span>}
    </div>
    <p className={styles.note}>{frame.note}</p>
    <div className={styles.inspect} aria-live="polite" aria-atomic="true">
      {selected === null ? "Select a vertex to inspect its connections." :
        <><strong>{value === undefined ? `Vertex ${selected}` : destination ?
          `${metric} to ${selected} is ${reading}` : metric?.startsWith("Cost to ") ?
          `${metric} from ${selected} is ${reading}` : `Vertex ${selected} · ${metric} ${reading}`}</strong>
          <div>{incident.length ? incident.map(edge => edge.label +
            (frame.oneWay && !edge.directed && !edge.rejected ? " (two-way)" : "")).join(" · ") : "No incident edges"}</div>
        </>}
    </div>
  </div>;
}
