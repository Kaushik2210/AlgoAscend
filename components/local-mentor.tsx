"use client";

import { useEffect, useRef, useState } from "react";
import type { WebWorkerMLCEngine } from "@mlc-ai/web-llm";
import type { Language } from "@/lib/curriculum";
import { completedLocalMentorReply, guidedMentor, mentorMessages } from "@/lib/mentor";
import type { MentorMode } from "@/lib/mentor";
import type { Problem } from "@/lib/problems";

const model = "Qwen2.5-Coder-0.5B-Instruct-q4f32_1-MLC";
type Session = {worker:Worker; engine?:WebWorkerMLCEngine; cancel?:()=>void};

export function LocalMentor({problem, language, mode, onHelp}: {
  problem:Problem; language:Language; mode:MentorMode; onHelp:()=>void;
}) {
  const [busy,setBusy] = useState(false);
  const [status,setStatus] = useState("");
  const [answer,setAnswer] = useState("");
  const session = useRef<Session|null>(null);
  const askButton = useRef<HTMLButtonElement>(null);
  const stopButton = useRef<HTMLButtonElement>(null);
  useEffect(()=>()=>{session.current?.cancel?.();session.current?.worker.terminate();session.current=null;},[]);

  function finish() {
    if (document.activeElement === stopButton.current) askButton.current?.focus();
    setBusy(false);
  }

  function stop() {
    session.current?.cancel?.();
    session.current?.worker.terminate();
    session.current=null;
    finish();
    setStatus("Stopped. You can try again or use guided help.");
  }

  async function ask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const question=String(new FormData(event.currentTarget).get("local-question") ?? "").trim();
    if (!question) return;
    if (!("gpu" in navigator)) {
      setStatus("This browser does not support WebGPU. Guided help is available above.");
      return;
    }
    setBusy(true);
    setAnswer("");
    setStatus("Preparing on-device AI…");
    let attempt = session.current;
    try {
      attempt ??= {worker:new Worker(new URL("./mentor-inference.worker.ts",import.meta.url),{type:"module"})};
    } catch {
      setBusy(false);
      setStatus("Could not start on-device AI. Guided help is available above.");
      return;
    }
    session.current = attempt;
    let timeout:number | undefined;
    let reportFailure: ((reason:Error)=>void) | undefined;
    const onError = () => reportFailure?.(new Error("The inference worker stopped."));
    attempt.worker.addEventListener("error",onError);
    try {
      const failure = new Promise<never>((_,reject)=>{
        reportFailure=reject;
        attempt.cancel=()=>reject(new Error("Stopped."));
        timeout=window.setTimeout(()=>reject(new Error("The model took too long.")),180_000);
      });
      const generate = async () => {
        if (!attempt.engine) {
          const {CreateWebWorkerMLCEngine}=await import("@mlc-ai/web-llm");
          if (session.current !== attempt) return "";
          let lastPercent=-10;
          attempt.engine=await CreateWebWorkerMLCEngine(attempt.worker,model,{
            initProgressCallback:({progress})=>{
              const percent=Math.floor(progress*100);
              if (session.current===attempt && (percent>=lastPercent+10 || percent===100)) {
                lastPercent=percent;
                setStatus(`Preparing the model · ${percent}%`);
              }
            },
          },{context_window_size:2048});
        }
        if (session.current !== attempt) return "";
        setStatus("Generating on this device…");
        const messages=mentorMessages({problemId:problem.id,language,mode,question});
        messages[0].content += ` Use these lesson facts to answer: ${problem.hints.join(" ")} Reply with one short sentence that answers the learner's question or asks a guiding question. Avoid invented examples, code, and pseudocode.`;
        const result=await attempt.engine.chat.completions.create({
          messages,max_tokens:96,temperature:0.25,stream:false,
        });
        const reply = result.choices[0];
        return completedLocalMentorReply(reply?.finish_reason, reply?.message.content);
      };
      const output=await Promise.race([generate(),failure]);
      if (session.current !== attempt) return;
      if (output) {
        setAnswer(output);
        setStatus("");
      } else {
        setStatus(`On-device AI did not return a complete answer. Guided response: ${guidedMentor(problem, mode, {})}`);
      }
      onHelp();
    } catch {
      if (session.current !== attempt) return;
      attempt.worker.terminate();
      session.current=null;
      setStatus("On-device AI could not finish. Try again or use guided help above.");
      finish();
    } finally {
      attempt.worker.removeEventListener("error",onError);
      window.clearTimeout(timeout);
      attempt.cancel=undefined;
      if (session.current===attempt) finish();
    }
  }

  return <details><summary>Ask on-device AI</summary>
    <p>On first use, your browser downloads about 290 MB and needs a compatible WebGPU device. Inference runs on this device using your typed question and public challenge context.</p>
    <form onSubmit={ask}>
      <label>Question for on-device AI<textarea name="local-question" rows={3} maxLength={1200} required/></label>
      <div className="rehearsal-actions">
        <button type="submit" ref={askButton} className="button primary" aria-disabled={busy}>Ask on-device AI</button>
        {busy && <button type="button" ref={stopButton} className="button secondary" onClick={stop}>Stop</button>}
      </div>
    </form>
    <div role="status" aria-atomic="true">
      {status && <p className="account-feedback">{status}</p>}
      {answer && <div className="mentor-answer"><strong>On-device AI response</strong><p>{answer}</p></div>}
    </div>
  </details>;
}
