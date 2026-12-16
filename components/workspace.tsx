"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowLeft, CodeXml, Maximize2, Minimize2, Play, Send, Sparkles } from "lucide-react";
import { languageNames } from "@/lib/curriculum";
import type { Language } from "@/lib/curriculum";
import { WorkspaceClock } from "./interview-clock";
import { ChallengeEditorial } from "./challenge-editorial";
import { MentorPanel } from "./mentor-panel";
import { starter } from "@/lib/problems";
import type { Problem } from "@/lib/problems";
import type { JudgeResult } from "@/lib/judge";
import { categoryForVerdict, recordMistake } from "@/lib/revision";
import { currentProgressScope, updateGuest, useGuest } from "@/lib/guest";
import { recordContestAcceptance } from "@/lib/contest";
import { addPracticeResult, emptyMetrics, recordPracticeHelp } from "@/lib/practice-metrics";
import { sharedContestPath } from "@/lib/shared-contest";

const CodeEditor = dynamic(() => import("./code-editor"), {ssr:false, loading:() => <p role="status">Loading editor…</p>});
const storageEvent = "algoascend-workspace";

function JudgeOutput({label, children}: {label: string; children: string}) {
  return <><p aria-hidden="true">{label}</p><pre tabIndex={0} role="group" aria-label={label}>{children}</pre></>;
}

function stored(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function save(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* The active editor remains available. */ }
  window.dispatchEvent(new Event(storageEvent));
}

function subscribe(listener: () => void) {
  const media = matchMedia("(prefers-color-scheme: light)");
  window.addEventListener(storageEvent,listener);
  window.addEventListener("storage",listener);
  window.addEventListener("algo-theme",listener);
  media.addEventListener("change",listener);
  return () => {
    window.removeEventListener(storageEvent,listener);
    window.removeEventListener("storage",listener);
    window.removeEventListener("algo-theme",listener);
    media.removeEventListener("change",listener);
  };
}

export function Workspace({problem, judgeAvailable, mentorAvailable, contestRoundId, sharedContestId, memoryMode = false, timedMock = false}: {problem: Problem; timedMock?: boolean; judgeAvailable: boolean; mentorAvailable: boolean; contestRoundId?: string; sharedContestId?: string; memoryMode?: boolean}) {
  const guest = useGuest();
  const contestMode = Boolean(contestRoundId || sharedContestId);
  const [language, setLanguage] = useState<Language | null>(null);
  const current = language ?? guest.language;
  const draftKey = `algoascend-draft/${problem.id}/${current}${memoryMode ? "/memory" : ""}`;
  const notesKey = `algoascend-notes/${problem.id}`;
  const historyKey = `algoascend-history/${problem.id}`;
  const draft = useSyncExternalStore(subscribe,() => stored(draftKey),() => null);
  const notes = useSyncExternalStore(subscribe,() => stored(notesKey),() => null);
  const history = useSyncExternalStore(subscribe,() => stored(historyKey),() => null);
  const light = useSyncExternalStore(subscribe,() => document.documentElement.dataset.theme === "light" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: light)").matches),() => false);
  const [fallback, setFallback] = useState<Partial<Record<Language,string>>>({});
  const [notesFallback, setNotesFallback] = useState<string>();
  const [input, setInput] = useState(problem.sample.stdin);
  const [explanation, setExplanation] = useState(false);
  const [hint, setHint] = useState(0);
  const allHintsRevealed = hint >= problem.hints.length;
  const [focus, setFocus] = useState(false);
  const [split, setSplit] = useState(44);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<JudgeResult | null>(null);
  const starterCode = memoryMode ? "" : starter[current];
  const code = draft ?? fallback[current] ?? starterCode;

  function edit(value: string) {
    setFallback(previous => ({...previous,[current]:value}));
    save(draftKey,value);
  }

  function revealHint() {
    if (allHintsRevealed) return;
    recordHelp(true);
    setHint(hint + 1);
  }

  function recordHelp(hintUsed = false) {
    updateGuest(profile => ({...profile, practiceMetrics:recordPracticeHelp(profile.practiceMetrics ?? emptyMetrics, problem.id, hintUsed)}));
  }

  async function execute(mode: "run" | "submit") {
    if (checking || !code.trim()) return;
    const progressScope = currentProgressScope();
    setChecking(true);
    setResult(null);
    setError("");
    try {
      const response = await fetch("/api/judge",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({problemId:problem.id,language:current,source:code,stdin:input,mode,sharedContestId})});
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error);
      setResult(payload);
      if (mode === "submit") {
        save(historyKey,[`${new Date().toLocaleString()} · ${languageNames[current]} · ${payload.verdict}`,...(stored(historyKey) ?? "").split("\n").filter(Boolean)].slice(0,10).join("\n"));
        const accepted = payload.verdict === "Accepted";
        const category = categoryForVerdict(payload.verdict);
        const judgedAt = Date.now();
        if (accepted || category) updateGuest(profile => {
          const first = !profile.solved.includes(problem.id);
          return {
            ...profile,
            solved: accepted && first ? [...profile.solved, problem.id] : profile.solved,
            contestRound: accepted && contestRoundId
              ? recordContestAcceptance(profile.contestRound, contestRoundId, problem.id, judgedAt)
              : profile.contestRound,
            mistakes: category ? {...profile.mistakes,[problem.id]:recordMistake(profile.mistakes[problem.id],payload.verdict,judgedAt,category)} : profile.mistakes,
            practiceMetrics: addPracticeResult(profile.practiceMetrics ?? emptyMetrics, problem.id, current, accepted, first),
          };
        }, progressScope);
      }
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Unable to reach the judge.");
    } finally {
      setChecking(false);
    }
  }

  return <>
    {memoryMode && <section className="surface practice-transfer"><div><h2>Code from memory</h2><p>Rebuild the solution in a separate blank draft, then submit it to the judge.</p></div><Link className="button secondary" href={`/learn/${problem.lesson}#implementation`}>Review the example</Link></section>}
    <div className="workspace-top"><Link className="text-link" href={sharedContestId ? `${sharedContestPath}/${sharedContestId}` : contestMode ? "/practice/contests" : "/practice"}><ArrowLeft size={16} aria-hidden="true"/> {contestMode ? "Back to contest" : "Challenge library"}</Link><button className="button secondary" type="button" onClick={() => setFocus(!focus)}>{focus ? <Minimize2 size={16}/> : <Maximize2 size={16}/>} {focus ? "Exit focus mode" : "Focus mode"}</button></div>
    {!focus && <label className="split-control">Panel width<input type="range" min="34" max="58" value={split} onChange={event => setSplit(Number(event.target.value))}/></label>}
    <div className={`workspace-grid ${focus ? "focused" : ""}`} style={{"--split":`${split}fr`,"--remaining":`${100-split}fr`} as React.CSSProperties}>
      {!focus && <div className="lesson-stack">
        <section className="surface"><h2>Problem statement</h2><p>{problem.description}</p><p>{problem.format}</p><p><strong>Constraints.</strong> {problem.constraints}</p><div className="samples"><div><h3>Sample input</h3><pre tabIndex={0}>{problem.sample.stdin}</pre></div><div><h3>Sample output</h3><pre tabIndex={0}>{problem.sample.expected}</pre></div></div></section>
        <section className="surface"><h2>Think Before You Code</h2><ol className="thinking-list"><li>Restate the input and output in your own words.</li><li>Work through a tiny example and an edge case.</li><li>Compare the simplest approach with one that fits the constraints.</li><li>Explain why it works, then implement and test.</li></ol><label>Personal notes<textarea value={notesFallback ?? notes ?? ""} rows={4} onChange={event => {setNotesFallback(event.target.value);setExplanation(false);save(notesKey,event.target.value);}}/></label>{!contestMode && !memoryMode && <div className="account-fields">
          <button className="button secondary" type="button" disabled={!(notesFallback ?? notes ?? "").trim()} onClick={() => { if (!explanation) recordHelp(); setExplanation(!explanation); }}>
            {explanation ? "Hide comparison" : "Compare my explanation"}
          </button>
          {explanation && <div aria-live="polite"><h3>Check your explanation</h3><p><strong>Reasoning.</strong> {problem.editorial.correctness}</p>
            <p><strong>Time and space.</strong> {problem.editorial.complexity}</p>
            <p><strong>Edge case.</strong> {problem.editorial.edgeCases[0]}</p></div>}
        </div>}</section>
        {!contestMode && !memoryMode && <><section className="surface"><h2>Progressive hints</h2><div id="workspace-hints" role="log" aria-label="Revealed hints">{problem.hints.slice(0,hint).map((text,index) => <p key={text}><strong>Hint {index+1}.</strong> {text}</p>)}</div>{problem.hints.length > 0 && <button className="button secondary" type="button" aria-controls="workspace-hints" aria-disabled={allHintsRevealed} onClick={revealHint}><Sparkles size={16} aria-hidden="true"/> {allHintsRevealed ? "All hints revealed" : hint ? "Reveal next hint" : "Reveal a hint"}</button>}<Link className="text-link" href={`/learn/${problem.lesson}`}>Review the lesson</Link></section>
        <ChallengeEditorial problem={problem} onReveal={() => recordHelp()}/><MentorPanel available={mentorAvailable} problem={problem} language={current} verdict={result?.verdict} onHelp={recordHelp}/></>}<section className="surface"><h2>Submission history</h2><Link className="text-link" href="/review">Open mistake notebook</Link>{history ? <ul>{history.split("\n").map((entry,index) => <li key={index}>{entry}</li>)}</ul> : <p>Your submissions will appear here.</p>}</section>
      </div>}
      <div className="lesson-stack">
        {timedMock && !contestMode && !memoryMode && <WorkspaceClock/>}
        <section className="surface workspace-editor"><div className="workspace-bar"><h2><CodeXml size={20}/> Source code</h2><label><span className="sr-only">Workspace language</span><select value={current} onChange={event => {setLanguage(event.target.value as Language);setResult(null);setError("");}} disabled={checking}>{Object.entries(languageNames).map(([id,name]) => <option key={id} value={id}>{name}</option>)}</select></label><details className="reset-control"><summary>Reset code</summary><button className="button secondary" type="button" onClick={event => {
          const reset = event.currentTarget.closest("details");
          edit(starterCode);
          if (reset) {
            reset.open = false;
            reset.querySelector("summary")?.focus();
          }
        }}>{memoryMode ? "Clear memory draft" : "Restore starter"}</button></details></div><CodeEditor code={code} onChange={edit} language={current} light={light}/></section>
        <section className="surface"><h2>Run and submit</h2><label>Custom input<textarea rows={3} value={input} onChange={event => setInput(event.target.value)} spellCheck={false}/></label><div className="run-actions"><button type="button" className="button secondary" disabled={!judgeAvailable || !code.trim()} aria-disabled={checking} onClick={() => execute("run")}><Play size={16}/> Run code</button><button type="button" className="button primary" disabled={!judgeAvailable || !code.trim()} aria-disabled={checking} onClick={() => execute("submit")}><Send size={16}/> Submit code</button></div>
          <div role="status" aria-atomic="true">
            {checking && <p>Waiting for the judge…</p>}
            {error && <p className="error">{error}</p>}
            {result?.contestScored === false && <p>Accepted. This submission did not add contest points.</p>}
            {result && result.contestScored !== false && <p className="sr-only">Judge verdict: {result.verdict}.</p>}
          </div>
          <p>{judgeAvailable ? "Run or submit sends your source to the configured execution service." : "Code execution requires a configured sandbox or Judge0 service."}</p>
          {result && <div className="results"><h3>{result.verdict}</h3>{result.cases.map(item => <details key={item.label}>
            <summary>{item.label} · {item.verdict}</summary>
            {item.expected !== undefined && <JudgeOutput label="Expected output">{item.expected}</JudgeOutput>}
            {item.stdout !== undefined && <JudgeOutput label="Actual output">{item.stdout || "(empty)"}</JudgeOutput>}
            {item.compileOutput && <JudgeOutput label="Compiler output">{item.compileOutput}</JudgeOutput>}
            {item.stderr && <JudgeOutput label="Standard error">{item.stderr}</JudgeOutput>}
            {(item.time || item.memory != null) && <p>{[item.time && `${item.time} seconds`,item.memory != null && `${item.memory} KB`].filter(Boolean).join(" · ")}</p>}
          </details>)}</div>}
        </section>
      </div>
    </div>
  </>;
}
