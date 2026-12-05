"use client";

import { useState } from "react";
import { computationFrames, computationModes } from "@/lib/computation-lab";
import type { ComputationMode } from "@/lib/computation-lab";
import { parseValues } from "@/lib/trace";
import { LabPlayback, useLabPlayback } from "./lab-playback";

export function ComputationLab() {
  const [mode,setMode] = useState<ComputationMode>("recursion");
  const [values,setValues] = useState("");
  const [target,setTarget] = useState("5");
  const [frames,setFrames] = useState(() => computationFrames("recursion",[],"5"));
  const [error,setError] = useState("");
  const playback = useLabPlayback(frames.length);
  const frame = frames[playback.step];
  return <div className="lesson-grid">
    <div className="lesson-stack">
      <section className="surface">
        <h2>Set up a trace</h2>
        <label>Computation<select value={mode} onChange={event => {
          const next=event.target.value as ComputationMode;
          const setup=computationModes[next];
          setMode(next);
          setValues(setup.values);
          setTarget(setup.target);
          setFrames(computationFrames(next,next==="recursion"?[]:parseValues(setup.values),setup.target));
          setError("");
          playback.seek(0);
        }}>{Object.entries(computationModes).map(([key,item])=><option key={key} value={key}>{item.title}</option>)}</select></label>
        <form className="account-fields" onSubmit={event=>{
          event.preventDefault();
          try {
            setFrames(computationFrames(mode,mode==="recursion"?[]:parseValues(values),target));
            setError("");
            playback.seek(0);
          } catch (issue) { setError(issue instanceof Error?issue.message:"Check the input."); }
        }}>
          {mode!=="recursion" && <label>{mode==="dp"?"Coin values":"Subset values"}<input value={values} onChange={event=>setValues(event.target.value)}/></label>}
          <label>{mode==="recursion"?"Fibonacci index":"Target sum"}<input value={target} onChange={event=>setTarget(event.target.value)} inputMode="numeric"/></label>
          <button type="submit" className="button secondary">Apply computation</button>
          {error && <p role="alert">{error}</p>}
        </form>
      </section>
      <section className="surface"><h2>Pseudocode</h2><ol className="experiment-code">
        {computationModes[mode].lines.map((line,index)=><li key={line} aria-current={frame.line===index?"step":undefined}>{line}</li>)}
      </ol></section>
    </div>
    <section className="surface">
      <h2>{mode==="recursion"?"Call stack":mode==="backtracking"?"Backtracking state":"DP table"}</h2>
      <ol className="experiment-values" aria-label="Current state">{frame.cells.map(cell=><li key={cell.label}><small>{cell.label}</small><strong>{cell.value}</strong></li>)}</ol>
      <p>{mode==="recursion"?"Calls":mode==="backtracking"?"States entered":"Transitions tried"} · {frame.operations}</p>
      <p aria-live={playback.playing?"off":"polite"}>{frame.message}</p>
      <LabPlayback playback={playback}/>
    </section>
  </div>;
}
