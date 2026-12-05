"use client";

import { useState } from "react";
import { compareSubarrays, stressSubarrays } from "@/lib/practice-workshop";
import type { Candidate } from "@/lib/practice-workshop";
import { parseValues } from "@/lib/trace";

const complexityCases = [
  {title:"Shrinking search space", code:"while remaining > 1:\n    remaining //= 2", answer:"O(log n)", why:"After k steps the remaining size is at most n / 2^k."},
  {title:"Every pair", code:"for left in range(n):\n    for right in range(left + 1, n):\n        compare(left, right)", answer:"O(n²)", why:"The inner-loop counts sum to n(n − 1)/2 comparisons."},
  {title:"A pointer that never resets", code:"right = 0\nfor left in range(n):\n    while right < n and can_extend(left, right):\n        right += 1", answer:"O(n)", why:"The outer loop takes n steps and the right pointer advances at most n times in total."},
];

export function PracticeWorkshop() {
  const [candidate, setCandidate] = useState<Candidate>("empty");
  const [input, setInput] = useState("-5, -2, -7");
  const [seed, setSeed] = useState("15");
  const [result, setResult] = useState("");
  const [exercise, setExercise] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const item = complexityCases[exercise];

  function compare() {
    try {
      const { expected, actual } = compareSubarrays(parseValues(input), candidate);
      setResult(expected === actual ? `Both methods returned ${actual}.` : `Counterexample. Reference ${expected}, candidate ${actual}.`);
    } catch (issue) {
      setResult(issue instanceof Error ? issue.message : "Check the input.");
    }
  }

  function stress() {
    if (!/^\d{1,9}$/.test(seed)) {
      setResult("Enter a seed from 0 to 999999999.");
      return;
    }
    const { checked, counterexample } = stressSubarrays(Number(seed), candidate);
    if (counterexample) {
      setInput(counterexample.values.join(", "));
      setResult(`Case ${checked} disagreed. Reference ${counterexample.expected}, candidate ${counterexample.actual}.`);
    } else setResult(`All ${checked} generated cases matched for seed ${seed}.`);
  }

  return <div className="lesson-grid">
    <section className="surface">
      <h2>Bug Hunter</h2>
      <p>The program should return the best sum of a nonempty contiguous subarray. Choose how to initialize the best sum, then compare the candidate against exhaustive search.</p>
      <pre tabIndex={0}>{`best = ${candidate === "empty" ? "0" : "−∞"}\nending = 0\nfor value in array:\n    ending = max(value, ending + value)\n    best = max(best, ending)`}</pre>
      <div className="account-fields">
        <label>Initialize the best sum<select value={candidate} onChange={event => {setCandidate(event.target.value as Candidate); setResult("");}}>
          <option value="empty">Zero</option><option value="nonempty">Negative infinity</option>
        </select></label>
        <label>Test array<input value={input} onChange={event => setInput(event.target.value)}/></label>
        <button className="button secondary" type="button" onClick={compare}>Compare on this input</button>
        <label>Generator seed<input value={seed} inputMode="numeric" onChange={event => setSeed(event.target.value)}/></label>
        <button className="button secondary" type="button" onClick={stress}>Stress test 50 arrays</button>
      </div>
      <p className="account-feedback" role="status">{result}</p>
    </section>
    <section className="surface">
      <h2>Complexity Detective</h2>
      <label>Snippet<select value={exercise} onChange={event => {
        setExercise(Number(event.target.value)); setAnswer(""); setFeedback("");
      }}>{complexityCases.map((entry,index) => <option key={entry.title} value={index}>{entry.title}</option>)}</select></label>
      <pre tabIndex={0}>{item.code}</pre>
      <div className="account-fields">
        <label>Time complexity<select value={answer} onChange={event => {setAnswer(event.target.value); setFeedback("");}}>
          <option value="">Choose an answer</option><option>O(log n)</option><option>O(n)</option><option>O(n²)</option>
        </select></label>
        <button className="button primary" type="button" disabled={!answer} onClick={() => setFeedback(
          answer === item.answer ? `Correct. ${item.why}` : "Recount how many times the inner operation can run across the whole snippet.",
        )}>Check complexity</button>
      </div>
      <p className="account-feedback" role="status">{feedback}</p>
    </section>
  </div>;
}
