"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, GitCompareArrows, ListOrdered, RotateCcw } from "lucide-react";
import type { WorkedStep } from "@/lib/lessons/define";
import styles from "./worked-trace.module.css";

export function WorkedTrace({steps}: {steps: WorkedStep[]}) {
  const [index,setIndex] = useState(0);
  const [compare,setCompare] = useState(false);
  const step = steps[index];
  if (!step) return null;
  const position = `Step ${index + 1} of ${steps.length}`;

  function move(to: number) {
    if (to < 0 || to >= steps.length) return;
    setIndex(to);
    if (to === 0) setCompare(false);
  }

  return <section className={`surface ${styles.example}`}>
    <h2><ListOrdered size={22} aria-hidden="true"/>Trace the example</h2>
    <div className={styles.timeline}>
      <span>{position}</span>
      <button type="button" aria-label="Restart example" onClick={() => move(0)}><RotateCcw size={16} aria-hidden="true"/> Restart</button>
    </div>
    <div className={styles.track} role="group" aria-label="Example steps">
      {steps.map((_, i) => <button type="button" key={i} onClick={() => move(i)}
        aria-label={`Go to step ${i+1}`} aria-current={i === index ? "step" : undefined} data-visited={i < index}>{i+1}</button>)}
    </div>
    <div className={styles.state}>
      {compare && index > 0 && <><h3>Previous step · {index}</h3><pre className={styles.prior}>{steps[index-1].state}</pre></>}
      <h3>Current step · {index+1}</h3><pre>{step.state}</pre>
    </div>
    <p>{step.explanation}</p>
    {index > 0 && <button type="button" className={styles.compare} aria-pressed={compare} onClick={() => setCompare(!compare)}>
      <GitCompareArrows size={18} aria-hidden="true"/>Compare steps {index} and {index + 1}
    </button>}
    <p className="sr-only" role="status">{`${position}. ${step.state}. ${step.explanation}`}{compare && index > 0 && ` Previous step: ${steps[index-1].state}`}</p>
    <div className={styles.actions}>
      <button className="button secondary" type="button" aria-disabled={index === 0} onClick={() => move(index - 1)}><ArrowLeft size={16} aria-hidden="true"/>Previous step</button>
      <button className="button primary" type="button" aria-disabled={index === steps.length - 1} onClick={() => move(index + 1)}>Next step<ArrowRight size={16} aria-hidden="true"/></button>
    </div>
  </section>;
}
