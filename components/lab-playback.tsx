"use client";

import { useEffect, useState } from "react";

export function useLabPlayback(length: number, {start = 0, interval = 800} = {}) {
  const [step, setStep] = useState(start);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const last = step >= length - 1;

  useEffect(() => {
    if (!playing || last) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 >= length - 1) setPlaying(false);
    }, interval / speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, last, speed, length, interval]);

  function seek(index: number) {
    setPlaying(false);
    setStep(index);
  }

  function toggle() {
    if (last) setStep(0);
    setPlaying(!playing);
  }

  return { step, last, playing, speed, seek, toggle, setSpeed, length };
}

export function LabPlayback({ playback }: { playback: ReturnType<typeof useLabPlayback> }) {
  const { step, last, playing, speed, seek, toggle, setSpeed, length } = playback;
  const stepLabel = `Step ${step + 1} of ${length}`;
  return <>
    <div className="trace-controls rehearsal-actions">
      <button type="button" className="button secondary" onClick={() => seek(0)}>Restart</button>
      <button type="button" className="button secondary" aria-disabled={!step} onClick={() => { if (step > 0) seek(step - 1); }}>Previous step</button>
      <button type="button" className="button primary" disabled={length < 2} onClick={toggle}>{playing ? "Pause" : "Play"}</button>
      <button type="button" className="button secondary" aria-disabled={last} onClick={() => { if (!last) seek(step + 1); }}>Next step</button>
    </div>
    <label>Timeline<span aria-hidden="true"> · {stepLabel}</span><input type="range" min={0} max={length - 1} value={step} aria-valuetext={stepLabel} onChange={event => seek(Number(event.target.value))}/></label>
    <label>Playback speed<select value={speed} onChange={event => setSpeed(Number(event.target.value))}>
      <option value={0.5}>0.5×</option><option value={1}>1×</option><option value={2}>2×</option>
    </select></label>
  </>;
}
