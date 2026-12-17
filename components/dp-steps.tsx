"use client";

import { useEffect, useRef, useState } from "react";
import type { LessonTable } from "@/lib/lesson-tables";
import styles from "./dp-steps.module.css";

// The browser considers a cell behind the sticky row heading to be in view.
// Measure the unobstructed part of the table before scrolling horizontally.
function revealCell(area:HTMLDivElement, cell:HTMLButtonElement) {
  const bounds=area.getBoundingClientRect();
  const heading=cell.closest("tr")?.querySelector("th");
  const left=(heading?.getBoundingClientRect().right ?? bounds.left) + 3;
  const right=bounds.right - 3;
  const rect=cell.getBoundingClientRect();
  if(rect.left < left || rect.right > right) {
    area.scrollLeft += (rect.left + rect.right - left - right)/2;
  }
}

export function DpSteps({table,index,move}: {table:LessonTable; index:number; move:(to:number)=>void}) {
  const [selected,setSelected] = useState<number | null>(null);
  const pinned = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const {frames,rows,columns} = table;
  const frame = frames[index];
  const first = selected === null ? -1 : frames.findIndex(f=>f.cells[selected] !== "·");
  const current = selected === null ? undefined : frame.cells[selected];
  const previous = selected === null ? undefined : frames[index-1]?.cells[selected];
  const title = selected === null ? "" : `${rows[Math.floor(selected/columns.length)]} / ${columns[selected%columns.length]}`;

  useEffect(()=>{
    const area = viewport.current;
    if (!area) return;
    const observer = new ResizeObserver(()=>{
      const scrollable = area.scrollWidth > area.clientWidth;
      setOverflow(scrollable);
      if (!scrollable) return;
      const target = area.querySelector<HTMLButtonElement>("button:focus-visible") ?? pinned.current ??
        Array.from(area.querySelectorAll<HTMLButtonElement>('[data-state="focus"]')).at(-1);
      if (target) revealCell(area,target);
    });
    observer.observe(area);
    return ()=>observer.disconnect();
  },[index,selected]);

  return <div className={styles.wrap} role="group" aria-label="Interactive DP table">
    <h3>{table.title}</h3>
    {overflow && <div className={styles.watch}>Scroll sideways for more columns.</div>}
    <div className={styles.scroll} ref={viewport} onFocus={event=>{
      const cell=event.target;
      if(cell instanceof HTMLButtonElement && cell.matches(":focus-visible")) revealCell(event.currentTarget,cell);
    }}>
      <table aria-label={table.title}>
        <thead><tr><td/>{columns.map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map((row,r)=><tr key={row}>
          <th scope="row">{row}</th>
          {columns.map((column,c)=>{
            const cell = r*columns.length+c;
            const value = frame.cells[cell];
            const state = frame.focus.includes(cell) ? "focus" : frame.sources.includes(cell) ? "source" : "";
            const name = value === "·" ? "Not filled yet" : value === "×" ? "Blocked" : value;
            return <td key={column}>{value === "—" ? <><span aria-hidden="true">—</span><span className="sr-only">Not applicable</span></> :
              <button type="button" ref={cell === selected ? pinned : undefined}
                data-state={state} data-empty={value === "·"}
                aria-label={`Row ${row}, column ${column}, ${name}${state ? ", "+state : ""}`}
                aria-pressed={selected === cell} onClick={()=>setSelected(selected === cell ? null : cell)}>
                {value}
              </button>}</td>;
          })}
        </tr>)}</tbody>
      </table>
    </div>
    <div className={styles.key}><span>Focus</span><span>Source</span><span>· Unfilled</span></div>
    <p>{frame.note}</p>
    <div className={styles.watch} aria-live="polite" aria-atomic="true">
      {selected === null ? "Select a cell to follow its value across steps." :
        <><strong>{title}</strong> {current === "·" ? "Not filled yet" :
          current === "×" ? "Blocked" :
          previous && previous !== "·" && previous !== current ? `${previous} → ${current}` : `Value ${current}`}</>}
    </div>
    {first >= 0 && first !== index && <button className={styles.jump} type="button" onClick={()=>{
      pinned.current?.focus();
      move(first);
    }}>Jump to step {first+1}<span> · first value</span></button>}
  </div>;
}
