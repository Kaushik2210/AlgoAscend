"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Crosshair, Equal, Pause, Play, RotateCcw } from "lucide-react";
import { binaryTrace, traces } from "@/lib/trace";
import { useLabPlayback } from "./lab-playback";
import styles from "./search-challenge.module.css";

const {values, target: initialTarget} = traces.binary;
const directions = [
  {label:"Left", icon:ArrowLeft, value:-1},
  {label:"Match", icon:Equal, value:0},
  {label:"Right", icon:ArrowRight, value:1},
];

export function SearchChallenge() {
  const [target, setTarget] = useState(initialTarget);
  const [hint, setHint] = useState("");
  const frames = binaryTrace(values, target);
  const {step, last, playing, seek, toggle} = useLabPlayback(frames.length, {start:1, interval:2300});
  const restart = useRef<HTMLButtonElement>(null);
  const frame = frames[step];
  const comparing = frame.line === 1;
  const mid = frame.active[0];
  const current = values[mid];
  const saved = frames.slice(0, step).findLast(item => item.line === 1 && values[item.active[0]] === target)?.active[0];
  const previous = frames[step - 1];
  const decision = comparing && step > 1 ? previous.message : "";
  const prompt = comparing ? `Midpoint ${current}. Which way for ${target}?` : frame.message;

  function move(index: number) {
    setHint("");
    seek(index);
  }

  function predict(direction: number) {
    if (direction !== Math.sign(target - current)) {
      const reason = current === target ? `${current} equals the target. Save this match.`
        : `${current} is ${current < target ? "smaller" : "larger"} than ${target}. The list is sorted.`;
      setHint(reason);
      return;
    }
    // Keep the boundary change visible in the feedback while moving to the next question.
    const next = step + 2;
    if (next === frames.length - 1) restart.current?.focus({preventScroll:true});
    move(next);
  }

  return <section className={styles.challenge} aria-labelledby="search-title">
    <div className={styles.heading}>
      <h2 id="search-title">Binary search</h2>
      <label><Crosshair size={17} aria-hidden="true"/>Target
        <select value={target} onChange={event => {setTarget(Number(event.target.value)); move(1);}}>
          {values.map(value => <option key={value}>{value}</option>)}
          <option value="40">40</option>
        </select>
      </label>
    </div>

    <div className={styles.chart} role="img" aria-label={`Sorted values: ${values.join(", ")}. ${frame.low <= frame.high ? `Search indices ${frame.low} to ${frame.high}.` : "Search range empty."} ${saved !== undefined ? `Match saved at index ${saved}.` : ""} ${frame.message}`}>
      {values.map((value, i) => {
        const active = comparing && mid === i;
        const matched = saved === i;
        const outside = i < frame.low || i > frame.high;
        return <div key={i} aria-hidden="true" className={styles.column}
          data-state={matched ? "saved" : active ? "mid" : outside ? "out" : "in"}>
          {active && <span className={styles.pointer}>MID<ArrowDown size={16}/></span>}
          {matched && <Check size={18}/>}
          <b>{value}</b>
          <span className={styles.bar} style={{height:`${9 + value * 0.46}%`}}/>
          <span className={styles.index}>{i}</span>
        </div>;
      })}
    </div>

    <div className={styles.feedback} role="status" aria-live={playing ? "off" : "polite"} aria-atomic="true">
      <strong>{prompt}</strong>
      <p className={hint ? styles.hint : undefined}>{hint || decision || (last
        ? `${frame.operations} comparisons. Change the target to try again.`
        : comparing ? "Use the sorted values to decide, or press play." : "Follow the remaining values above.")}</p>
    </div>
    <div className={styles.decisions}>
      {playing ? <button className="button secondary" type="button" onClick={() => {restart.current?.focus({preventScroll:true}); toggle();}}>Pause to predict</button>
        : last ? <button type="button" className="button secondary" onClick={() => {restart.current?.focus({preventScroll:true}); move(1);}}>Try again <RotateCcw size={16}/></button>
        : comparing ? directions.map(({label,icon:Icon,value}) =>
          <button key={label} type="button" className="button secondary" onClick={() => predict(value)}><Icon size={17} aria-hidden="true"/>{label}</button>)
        : <button className="button secondary" type="button" onClick={() => {restart.current?.focus({preventScroll:true}); move(step+1);}}>
          {step === frames.length - 2 ? "See the result" : "Find the midpoint"} <ArrowRight size={16}/>
        </button>}
    </div>
    <div className={styles.controls}>
      <button type="button" ref={restart} className="icon-button" aria-label="Restart trace" onClick={() => move(0)}><RotateCcw size={18}/></button>
      <button type="button" className="icon-button" aria-label="Previous step" aria-disabled={step === 0} onClick={() => {if (step > 0) move(step - 1);}}><ChevronLeft size={20}/></button>
      <button type="button" className="icon-button play-button" aria-label={playing ? "Pause trace" : "Play trace"} onClick={() => {setHint(""); toggle();}}>{playing ? <Pause size={18}/> : <Play size={18} fill="currentColor"/>}</button>
      <button type="button" className="icon-button" aria-label="Next step" aria-disabled={last} onClick={() => {if (!last) move(step + 1);}}><ChevronRight size={20}/></button>
      <input aria-label="Search timeline" type="range" min={0} max={frames.length-1} value={step} aria-valuetext={`Step ${step+1} of ${frames.length}`} onChange={event => move(Number(event.target.value))}/>
      <span className="step-counter">{step+1} / {frames.length}</span>
    </div>
  </section>;
}
