"use client";

import {useState} from "react";
import type {UpcomingContest} from "@/lib/codeforces";

const bands = ["800-1000","1000-1200","1200-1400","1400-1600","1600-1900","1900-2100","2100-2400","2400-"];
const topics = [["","Any topic"],["implementation","Implementation"],["graphs","Graphs"],["dp","Dynamic programming"],["math","Math"],["strings","Strings"]];

export function CodeforcesPlanner(){
  const [band,setBand]=useState(bands[0]);
  const [topic,setTopic]=useState("");
  const [rounds,setRounds]=useState<UpcomingContest[]|null>(null);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const tags = [topic,band].filter(Boolean).join(",");

  async function load(){
    setBusy(true);
    setMessage("");
    try{
      const response=await fetch("/api/codeforces/upcoming");
      const data=await response.json();
      if(!response.ok) throw new Error("Unavailable");
      setRounds(data.contests);
    }catch{
      setMessage("Upcoming rounds could not be loaded. Use the contest calendar below.");
    }finally{
      setBusy(false);
    }
  }

  return <div className="lesson-grid account-actions">
    <section className="surface">
      <h2>Codeforces practice tracks</h2>
      <p>Choose a problem rating range and topic. These are practice targets.</p>
      <div className="account-fields">
        <label>Problem rating<select value={band} onChange={event=>setBand(event.target.value)}>
          {bands.map(item=><option key={item} value={item}>{item.endsWith("-")?"2400+":item}</option>)}
        </select></label>
        <label>Practice topic<select value={topic} onChange={event=>setTopic(event.target.value)}>
          {topics.map(([id,title])=><option key={id} value={id}>{title}</option>)}
        </select></label>
      </div>
      <a className="text-link" href={`https://codeforces.com/problemset?order=BY_RATING_ASC&tags=${encodeURIComponent(tags)}`}>Open filtered Codeforces problems</a>
    </section>
    <section className="surface">
      <h2>Upcoming Codeforces rounds</h2>
      <button type="button" className="button secondary" disabled={busy} onClick={load}>{busy?"Loading rounds…":rounds?"Refresh rounds":"Load upcoming rounds"}</button>
      <p role="status">{message || (rounds && !rounds.length?"No upcoming rounds are listed.":"")}</p>
      {!!rounds?.length && <ul className="contest-challenges">{rounds.map(round=><li key={round.id}>
        <a className="text-link" href={`https://codeforces.com/contest/${round.id}`}>{round.name}</a>
        <time dateTime={new Date(round.startsAt).toISOString()}>{new Date(round.startsAt).toLocaleString()}</time>
      </li>)}</ul>}
      <a className="text-link" href="https://codeforces.com/contests">Open contest calendar</a>
    </section>
  </div>;
}
