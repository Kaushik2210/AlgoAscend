"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { Timer } from "lucide-react";

const formats = { coding: 1800, technical: 2700, behavioral: 120 } as const;
export type Format = keyof typeof formats;
type Round = {format: Format; seconds: number; deadline: number | null};
const key = "algoascend-interview-clock-v1";

function fresh(format: Format): Round {
  return {format, seconds: formats[format], deadline: null};
}

function read() {
  try { return localStorage.getItem(key); } catch { return null; }
}

function decode(raw: string | null): Round {
  try {
    const saved: Round = JSON.parse(raw ?? "null");
    if (saved && (saved.format === "coding" || saved.format === "technical") &&
      Number.isInteger(saved.seconds) && saved.seconds >= 0 && saved.seconds <= formats[saved.format] &&
      (saved.deadline === null || Number.isSafeInteger(saved.deadline))) return saved;
  } catch { /* A corrupt timer should never prevent opening an editor. */ }
  return fresh("coding");
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(key, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(key, notify);
  };
}

// One interview round spans the rehearsal and coding tabs on this browser.
// Behavioral answers and any fallback for blocked storage stay in this tab.
export function useInterviewRound() {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  const [local, setLocal] = useState<Round | null>(null);
  function update(round: Round) {
    const behavioral = round.format === "behavioral";
    try {
      if (behavioral) {
        if (local?.format !== "behavioral") localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, JSON.stringify(round));
      }
      setLocal(behavioral ? round : null);
      window.dispatchEvent(new Event(key));
    } catch {
      setLocal(round);
    }
  }
  return {round:local ?? decode(raw), update, changeFormat:(format:Format)=>update(fresh(format))};
}

function remaining({seconds,deadline}: Round) {
  if (deadline === null) return seconds;
  return Math.min(seconds,Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
}

const plans = {
  coding: [
    [4,"Clarify the task and work an example."],
    [6,"Explain a baseline and choose an approach."],
    [12,"Implement and explain your key decisions."],
    [8,"Run edge cases and state the complexity."],
  ],
  technical: [
    [5,"Clarify constraints and confirm an example."],
    [10,"Explain a baseline and compare alternatives."],
    [20,"Implement and explain the invariant."],
    [10,"Test edge cases, defend the complexity and discuss larger inputs."],
  ],
} as const;

function TimePlan({format,seconds,started}: {format: keyof typeof plans; seconds:number; started:boolean}) {
  const elapsed = formats[format] - seconds;
  const plan = plans[format];
  return <div className="time-plan">
    <h3>Suggested pace</h3>
    <progress aria-label="Round elapsed" max={formats[format]} value={elapsed}/>
    <ol className="rehearsal-steps">
      {plan.map(([minutes,description],i)=>{
        const from = plan.slice(0,i).reduce((sum,step)=>sum + step[0]*60,0);
        const current = started && elapsed >= from && elapsed < from + minutes*60;
        return <li key={description} aria-current={current ? "step" : undefined}>
          <strong>{minutes} min</strong><span>{description}</span>
        </li>;
      })}
    </ol>
  </div>;
}

export function InterviewClock({round,update,showPlan}: ReturnType<typeof useInterviewRound> & {showPlan?:boolean}) {
  const {format,deadline} = round;
  const listen = useCallback((notify:()=>void)=>{
    if (deadline === null || deadline <= Date.now()) return () => {};
    const interval = window.setInterval(()=>{
      notify();
      if (Date.now() >= deadline) window.clearInterval(interval);
    },250);
    document.addEventListener("visibilitychange",notify);
    return ()=>{
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange",notify);
    };
  },[deadline]);
  const seconds = useSyncExternalStore(listen,()=>remaining(round),()=>round.seconds);
  const running = seconds > 0 && deadline !== null;
  const timerAction = running ? "Pause timer" : seconds < formats[format] && seconds > 0 ? "Resume timer" : "Start timer";
  function toggle() {
    const left = remaining(round);
    update({format, seconds:left, deadline:running ? null : Date.now() + left * 1000});
  }
  const minutesText = String(Math.floor(seconds / 60)).padStart(2,"0");
  const secondsText = String(seconds % 60).padStart(2,"0");
  return <>
    <p className="rehearsal-clock" role="timer" aria-label="Time remaining">{minutesText}:{secondsText}</p>
    <div className="rehearsal-actions">
      <button className="button primary" type="button" onClick={toggle} disabled={seconds === 0}>{timerAction}</button>
      <button className="button secondary" type="button" onClick={()=>update(fresh(format))} disabled={seconds === formats[format] && !running}>Reset timer</button>
    </div>
    <div role="status">{seconds === 0 ? "Time is up. Review your response." : ""}</div>
    {showPlan && format !== "behavioral" && <TimePlan format={format} seconds={seconds} started={running || seconds < formats[format]}/>}
  </>;
}

export function WorkspaceClock() {
  const clock = useInterviewRound();
  return <section className="mock-clock" aria-label="Interview timer">
    <strong><Timer size={18} aria-hidden="true"/>{clock.round.format === "technical" ? "Technical round" : "Coding mock"}</strong>
    <InterviewClock {...clock}/>
  </section>;
}
