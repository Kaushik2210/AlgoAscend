"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUp, Bug, CheckCircle2, CodeXml, Lightbulb, ListChecks, Sigma, Terminal } from "lucide-react";
import { languageNames } from "@/lib/curriculum";
import type { Language, lessons } from "@/lib/curriculum";
import { WorkedTrace } from "./worked-trace";
import type { LessonGraph } from "@/lib/lesson-graphs";
import type { LessonTable } from "@/lib/lesson-tables";
import type { TraceQuestion } from "@/lib/trace-questions";
import { TracePanel } from "./trace-panel";
import { recordMistake, recordReview } from "@/lib/revision";
import { updateGuest, useGuest } from "@/lib/guest";
import styles from "./lesson-view.module.css";

const sections = [
  ["idea","Idea"], ["prediction","Predict"], ["trace","Trace"],
  ["implementation","Code"], ["debug","Debug"], ["practice","Practice"],
];

export function LessonView({lesson, graph, table, check}: {lesson: typeof lessons[number]; graph?:LessonGraph; table?:LessonTable; check?:TraceQuestion}) {
  const guest = useGuest();
  const [answer, setAnswer] = useState<number | null>(null);
  const [graded, setGraded] = useState<number | null>(null);
  const result = graded === null || graded !== answer ? undefined : graded === lesson.correct ? "correct" : "retry";
  const [language, setLanguage] = useState<Language | null>(null);
  const [operandA, setOperandA] = useState(4);
  const [operandB, setOperandB] = useState(8);
  const [output, setOutput] = useState<number | null>(null);
  const completed = guest.completed.includes(lesson.id);
  const codeLanguage = language ?? guest.language;
  const id = lesson.id;
  useEffect(() => {
    updateGuest(profile => profile.openedLessons?.includes(id) ? profile : {
      ...profile, openedLessons: [...(profile.openedLessons ?? []),id],
    });
  }, [id]);

  function grade() {
    if (answer === null || answer === graded) return;
    const correct = answer === lesson.correct;
    const now = Date.now();
    setGraded(answer);
    updateGuest(profile => ({
      ...profile,
      completed: correct && !profile.completed.includes(lesson.id) ? [...profile.completed,lesson.id] : profile.completed,
      reviews:{...profile.reviews,[lesson.id]:recordReview(profile.reviews[lesson.id],correct,now)},
      mistakes:correct ? profile.mistakes : {...profile.mistakes,[lesson.id]:recordMistake(profile.mistakes[lesson.id],`Prediction: ${lesson.answers[answer]}`,now)},
    }));
  }

  return <>
    <nav className={styles.guide} aria-label="Lesson guide">
      {sections.map(([anchor,label], index) => <a key={anchor} href={`#${anchor}`}>
        <span aria-hidden="true">0{index+1}</span>{label}
      </a>)}
    </nav>
    <div className={styles.steps}>
      <section className={`surface ${styles.idea}`} id="idea" tabIndex={-1}>
        <h2><Lightbulb size={22} aria-hidden="true"/>The idea</h2>
        <p className={styles.before}><strong>Prerequisites.</strong> {lesson.prerequisites}</p>
        <p className={styles.analogy}>{lesson.analogy}</p>
        <p>{lesson.explanation}</p>
        <details><summary>Why it works</summary><p>{lesson.formal}</p></details>
      </section>

      <section className={`surface quiz ${styles.prediction}`} id="prediction" tabIndex={-1}>
        <h2><ListChecks size={23} aria-hidden="true"/>Predict what happens</h2>
        <fieldset>
          <legend>{lesson.question}</legend>
          {lesson.answers.map((option, index) => <label key={option} data-result={answer === index ? result : undefined}>
            <input type="radio" name="prediction" checked={answer === index} onChange={() => setAnswer(index)}/>{option}
          </label>)}
        </fieldset>
        <div className={styles.response}>
          <button type="button" className="button primary" disabled={answer === null} aria-disabled={answer !== null && answer === graded} onClick={grade}>Check prediction</button>
          {result && <a className="text-link" href="#trace">{result === "retry" ? "Test it in the trace" : "Walk through the trace"}<ArrowDown size={16} aria-hidden="true"/></a>}
        </div>
        <div className={styles.feedback} data-result={result} aria-live="polite" aria-atomic="true">
          {result === "correct" && <><strong><CheckCircle2 size={18} aria-hidden="true"/>Correct</strong><p>{lesson.feedback}</p></>}
          {result === "retry" && <><strong><Lightbulb size={18} aria-hidden="true"/>Try another answer</strong><p>{lesson.revision}</p></>}
        </div>
      </section>

      <div className={styles.trace} id="trace" tabIndex={-1} role="group" aria-label="Lesson trace">
        {lesson.algorithm ? <TracePanel initial={lesson.algorithm}/> : lesson.workedTrace ? <WorkedTrace steps={lesson.workedTrace} graph={graph} table={table} check={check}/> :
          <section className="surface">
            <h2><Sigma size={22} aria-hidden="true"/>Trace the sum</h2>
            <form className="sum-form" onSubmit={event => { event.preventDefault(); setOutput(operandA + operandB); }}>
              <label>First integer<input type="number" required min="-10000" max="10000" value={operandA} onChange={event => {setOperandA(Number(event.target.value)); setOutput(null);}}/></label>
              <label>Second integer<input type="number" required min="-10000" max="10000" value={operandB} onChange={event => {setOperandB(Number(event.target.value)); setOutput(null);}}/></label>
              <button className="button secondary" type="submit">Show output</button>
            </form>
            <p aria-live="polite" className="sum-result">{output !== null && `Read ${operandA} and ${operandB}. Add the operands. Print ${output}.`}</p>
          </section>}
        <a className="text-link" href="#prediction"><ArrowUp size={16} aria-hidden="true"/>{result === "retry" ? "Retry prediction" : "Return to prediction"}</a>
      </div>

      <section className={`surface ${styles.implementation}`} id="implementation" tabIndex={-1}>
        <h2><CodeXml size={23} aria-hidden="true"/>From pseudocode to implementation</h2>
        <details><summary>Read the pseudocode</summary><pre tabIndex={0}>{lesson.pseudocode}</pre></details>
        <label>Implementation language
          <select value={codeLanguage} onChange={event => setLanguage(event.target.value as Language)}>
            {Object.entries(languageNames).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        <pre key={codeLanguage} tabIndex={0}><code>{lesson.code[codeLanguage]}</code></pre>
        <details><summary>Explain the steps</summary><p>{lesson.walkthrough}</p></details>
        <dl><dt>Time</dt><dd>{lesson.runtime}</dd><dt>Space</dt><dd>{lesson.memory}</dd></dl>
      </section>

      <section className="surface" id="debug" tabIndex={-1}>
        <h2><Bug size={22} aria-hidden="true"/>Debug and revise</h2>
        <p>{lesson.debug}</p><p>{lesson.fill}</p>
        <details><summary>Check your reasoning</summary><p>{lesson.mistakes}</p><p>{lesson.edge}</p><p>{lesson.revision}</p>{lesson.further && <p><strong>Next.</strong> {lesson.further}</p>}</details>
      </section>

      <section className={`surface ${styles.practice}`} id="practice" tabIndex={-1}>
        <h2><Terminal size={23} aria-hidden="true"/>Put it into practice</h2>
        {completed ? <p className="success"><CheckCircle2 size={18} aria-hidden="true"/> Lesson complete</p> :
          <p>A correct prediction marks this lesson complete. You can try the coding challenge at any time.</p>}
        <div>
          <Link className="button primary" href={`/practice/${lesson.problem}`}>Practice this concept <ArrowRight size={16} aria-hidden="true"/></Link>
          {completed ? <Link className="text-link" href={`/practice/${lesson.problem}?memory=1`}>Code from memory</Link> :
            <a className="text-link" href="#prediction">Go to prediction</a>}
        </div>
        <div><Link className="text-link" href="/learn">Back to roadmap</Link><Link className="text-link" href="/review">Revision and mistakes</Link></div>
      </section>
    </div>
  </>;
}
