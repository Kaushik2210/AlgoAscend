"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Braces, Check, ChevronDown, CircleDot, Pause, Play, RotateCcw } from "lucide-react";
import { accumulationTrace, binaryTrace, bubbleTrace, parseValues, traces } from "@/lib/trace";
import { useLabPlayback } from "./lab-playback";
import { SearchBattle } from "./search-battle";
import type { Algorithm, Frame } from "@/lib/trace";

type Example = {label:string; values:readonly number[]; target?:number};
const examples: Record<Algorithm, Example[]> = {
  binary: [
    {label:"Duplicates", values:[2,7,7,7,9], target:7},
    {label:"Missing target", values:[3,8,12,19,25], target:10},
  ],
  bubble: [
    {label:"Already sorted", values:[1,2,3,4,5]},
    {label:"Reverse order", values:[5,4,3,2,1]},
  ],
  accumulate: [
    {label:"Cancel to zero", values:[4,-8,3,1]},
    {label:"All negative", values:[-2,-5,-1,-3]},
  ],
};

function makeFrames(algorithm: Algorithm, values: readonly number[] = traces[algorithm].values, target = traces.binary.target): Frame[] {
  if (algorithm === "binary") return binaryTrace(values,target);
  if (algorithm === "accumulate") return accumulationTrace(values);
  return bubbleTrace(values);
}

function StateChanges({previous, frame, algorithm}: {previous?:Frame; frame:Frame; algorithm:Algorithm}) {
  const changes: [string, number, number][] = [];
  if (previous) {
    if (algorithm === "bubble") {
      frame.values.forEach((value, i) => {
        if (value !== previous.values[i]) changes.push([`a[${i}]`,previous.values[i],value]);
      });
    }
    if (frame.low !== previous.low) changes.push([algorithm === "accumulate" ? "next index" : "low", previous.low, frame.low]);
    if (frame.high !== previous.high) changes.push(["high", previous.high, frame.high]);
    if (frame.total !== undefined && previous.total !== undefined && frame.operations > previous.operations) {
      changes.push(["total", previous.total, frame.total]);
    } else if (frame.operations > previous.operations) {
      changes.push(["comparisons", previous.operations, frame.operations]);
    }
  }
  return <div role="group" aria-label="State changes" className="state-changes">
    {changes.length > 0 ? changes.map(([name,from,to]) => <span key={name}>{name} <b>{from} → {to}</b></span>) :
      <span>{!previous ? "Initial state" : frame.result !== undefined ? `Return ${frame.result}` : "No variable update"}</span>}
  </div>;
}

export function TracePanel({ initial = "binary", battle = false }: { initial?: Algorithm; battle?: boolean }) {
  const [algorithm, setAlgorithm] = useState<Algorithm>(initial);
  const [frames, setFrames] = useState(() => makeFrames(initial));
  const {step:index, playing, speed, last, seek, toggle, setSpeed} = useLabPlayback(frames.length, {interval:1400});
  const [input, setInput] = useState(traces[initial].values.join(", "));
  const [target, setTarget] = useState(String(traces.binary.target));
  const [appliedTarget, setAppliedTarget] = useState(traces.binary.target);
  const [error, setError] = useState("");
  const frame = frames[index];
  const title = traces[algorithm].title;
  const max = Math.max(1, ...frame.values.map(Math.abs));
  const middle = frame.active[0];
  const final = frames[frames.length - 1];
  const contrastingWindow = algorithm === "binary" ? "Search window" : algorithm === "bubble" ? "Unsorted window" : "Unread values";
  const activeLabel = algorithm === "binary" ? "Midpoint" : algorithm === "bubble" ? "Compared pair" : "Current item";

  function loadExample(next: Algorithm, values: readonly number[], find = traces.binary.target) {
    setAlgorithm(next);
    setFrames(makeFrames(next,values,find));
    seek(0);
    setInput(values.join(", "));
    setTarget(String(find));
    setAppliedTarget(find);
    setError("");
  }

  function applyInput(event: React.FormEvent) {
    event.preventDefault();
    try {
      const values = parseValues(input);
      const nextTarget = Number(target);
      if (algorithm === "binary" && !/^-?\d{1,3}$/.test(target.trim())) throw new Error("Enter an integer target between −999 and 999.");
      setFrames(makeFrames(algorithm,values,nextTarget));
      setAppliedTarget(nextTarget);
      seek(0);
      setError("");
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Check the input values.");
    }
  }

  return (
    <div className="trace-panel">
      <div className="trace-top">
        <div className="trace-tab"><Braces size={18} aria-hidden="true"/> <span>Algorithm Explorer</span></div>
        <span className="live-label"><CircleDot size={12} aria-hidden="true"/> LIVE TRACE</span>
      </div>
      <div className="trace-content">
          <div className="trace-heading">
            <label className="select-wrap"><span className="sr-only">Algorithm</span><select value={algorithm} onChange={event => {
              const next = event.target.value as Algorithm;
              loadExample(next,traces[next].values);
            }}><option value="binary">Binary Search</option><option value="bubble">Bubble Sort</option><option value="accumulate">Running Total</option></select><ChevronDown size={15} aria-hidden="true"/></label>
            <span className="complexity">{traces[algorithm].complexity}</span>
          </div>
        <div className="trace-examples" role="group" aria-label="Try an example">
          <span>Try an example</span>
          {examples[algorithm].map(example => <button type="button" className="button secondary" key={example.label}
            onClick={() => loadExample(algorithm,example.values,example.target)}>{example.label}</button>)}
        </div>
        <div className="plot">
          <div className="plot-key">
            <span><i/> {contrastingWindow}</span>
            <span><i/> {activeLabel}</span>
            {frame.savedIndex !== undefined && <span className="success"><Check size={14} aria-hidden="true"/>Saved index {frame.savedIndex}</span>}
          </div>
          <div className="bars-viewport" tabIndex={0} role="img" aria-label={`${title} array. ${frame.values.join(", ")}. ${frame.message}`}>
          <div className={`bars ${algorithm === "accumulate" ? "array-tiles" : ""}`} aria-hidden="true" style={{minWidth:`${frame.values.length * (frame.values.some(v => String(v).length > 2) ? 42 : 24)}px`}}>
            {frame.values.map((value, position) => {
              const active = frame.active.includes(position);
              const outside = position < frame.low || position > frame.high;
              const saved = frame.savedIndex === position;
              return <div className={`bar-column ${active ? "active" : ""} ${outside && !active ? "outside" : ""} ${saved ? "saved" : ""}`} key={position}>
                {saved && <Check size={15}/>}
                <span className="bar-value">{value}</span>{algorithm !== "accumulate" && <span className="bar" style={{ height: `${Math.round(13 + 82 * Math.abs(value) / max)}%` }}/>}<span className="bar-index">{position}</span>
              </div>;
            })}
          </div>
          </div>
          <div className="plot-bottom"><span>INDEX</span>{algorithm === "binary" && <span>TARGET <b>{appliedTarget}</b></span>}{algorithm === "accumulate" && <span>RUNNING TOTAL <b>{frame.total}</b></span>}</div>
        </div>
        <div className="trace-message" aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <span className="message-pointer" aria-hidden="true">↳</span><span>{frame.message}</span>
          {frame.savedIndex !== undefined && !last && <span className="sr-only">Saved index {frame.savedIndex}.</span>}
        </div>
        <StateChanges frame={frame} previous={frames[index-1]} algorithm={algorithm}/>
        <div className="trace-controls">
          <div className="transport">
            <button type="button" className="icon-button" aria-label="Restart trace" onClick={() => seek(0)}><RotateCcw size={17}/></button>
            <button type="button" className="icon-button" aria-label="Previous step" aria-disabled={index === 0} onClick={() => { if (index > 0) seek(index - 1); }}><ArrowLeft size={17}/></button>
            <button type="button" className="icon-button play-button" aria-label={playing ? "Pause trace" : "Play trace"} onClick={toggle}>{playing ? <Pause size={17}/> : <Play size={17}/>}</button>
            <button type="button" className="icon-button" aria-label="Next step" aria-disabled={last} onClick={() => { if (!last) seek(index + 1); }}><ArrowRight size={17}/></button>
          </div>
          <span className="step-counter">STEP {String(index + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}</span>
        </div>
          <label className="scrubber">Timeline <input type="range" min="0" max={frames.length - 1} value={index} aria-valuetext={`Step ${index + 1} of ${frames.length}`} onChange={event => seek(Number(event.target.value))}/></label>
          <form className="trace-form" onSubmit={applyInput}>
            <label>Array values<input value={input} onChange={event => setInput(event.target.value)} aria-describedby={error ? "trace-error" : undefined}/></label>
            {algorithm === "binary" && <label className="target-field">Target<input value={target} onChange={event => setTarget(event.target.value)} inputMode="text"/></label>}
            <button className="button secondary" type="submit">Apply input</button>
          </form>
          {error && <p id="trace-error" role="alert" className="error">{error}</p>}
          <div className="trace-details">
            <div><strong>Pseudocode</strong><ol className="pseudocode">{traces[algorithm].pseudocode.map((line, position) => <li key={line} aria-current={position === frame.line ? "step" : undefined}><code>{line}</code></li>)}</ol></div>
            <div><strong>Variables</strong><dl className="variables"><dt>low</dt><dd>{frame.low}</dd><dt>high</dt><dd>{frame.high}</dd><dt>{algorithm === "binary" ? "mid" : algorithm === "bubble" ? "left" : "index"}</dt><dd>{middle ?? "—"}</dd><dt>{algorithm === "accumulate" ? "additions" : "comparisons"}</dt><dd>{frame.operations}</dd></dl>
            <label>Speed<select value={speed} onChange={event => setSpeed(Number(event.target.value))}><option value={0.5}>0.5×</option><option value={1}>1×</option><option value={2}>2×</option></select></label></div>
          </div>
          {battle && algorithm === "binary" && <SearchBattle values={final.values} target={appliedTarget} binaryCount={final.operations} match={final.result ?? -1}/> }
      </div>
    </div>
  );
}
