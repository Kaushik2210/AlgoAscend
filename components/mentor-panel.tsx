"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { LocalMentor } from "./local-mentor";
import type { Language } from "@/lib/curriculum";
import type { Problem } from "@/lib/problems";
import { guidedMentor, mentorModes } from "@/lib/mentor";
import type { MentorMode } from "@/lib/mentor";

export function MentorPanel({available, problem, language, verdict, onHelp}: {
  available: boolean; problem: Problem; language: Language; verdict?: string; onHelp: () => void;
}) {
  const [mode,setMode] = useState<MentorMode>("hint");
  const [answer,setAnswer] = useState("");
  const [source,setSource] = useState<"guided"|"ai">("guided");
  const [nextHint,setNextHint] = useState(0);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);

  function guide() {
    setError("");
    setSource("guided");
    setAnswer(guidedMentor(problem, mode, {step:nextHint, verdict}));
    if (mode === "hint") setNextHint(step => Math.min(step + 1, problem.hints.length - 1));
    onHelp();
  }

  async function ask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setAnswer("");
    setError("");
    try {
      const result = await fetch("/api/mentor", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({problemId:problem.id,language,mode,question:form.get("question")}),
      });
      const payload = await result.json();
      if (!result.ok) throw new Error(payload.error);
      setSource("ai");
      setAnswer(payload.answer);
      onHelp();
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Unable to reach AlgoMentor.");
    } finally {
      setLoading(false);
    }
  }

  return <section className="surface mentor">
    <h2><Sparkles size={20} aria-hidden="true"/> AlgoMentor</h2>
    <p>Choose the kind of help you need. Guided responses use the lesson and your latest judge verdict.</p>
    <div className="account-fields">
      <label>Teaching mode<select value={mode} onChange={event => setMode(event.target.value as MentorMode)}>
        {Object.entries(mentorModes).map(([id,title]) => <option key={id} value={id}>{title}</option>)}
      </select></label>
      <button type="button" className="button secondary" disabled={loading} onClick={guide}>
        {mode === "hint" && nextHint > 0 ? "Show next guided hint" : "Show guided help"}
      </button>
    </div>
    <LocalMentor problemId={problem.id} language={language} mode={mode} onHelp={onHelp}/>
    {available && <details><summary>Ask hosted AI</summary>
      <p>Only the question you type, your selected language and mode, and the public challenge are sent.</p>
      <form onSubmit={ask}>
        <label>Your question<textarea name="question" rows={3} maxLength={1200} required/></label>
        <button type="submit" className="button secondary" disabled={loading}>Ask AlgoMentor</button>
      </form>
    </details>}
    <div aria-live="polite">{loading && <p>Waiting for AlgoMentor…</p>}
      {error && <p className="error">{error}</p>}
      {answer && <div className="mentor-answer"><strong>{source === "ai" ? "AI-generated explanation" : "Guided response"}</strong><p>{answer}</p></div>}
    </div>
  </section>;
}
