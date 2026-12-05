"use client";

import { useRef, useState } from "react";
import { Download } from "lucide-react";
import { createGuestBackup, guestBackupLimit, mergeGuestBackup, parseGuestBackup } from "@/lib/guest-backup";
import type { GuestProgress } from "@/lib/guest-backup";
import { updateGuest, useGuest } from "@/lib/guest";

export function ProgressBackup() {
  const profile = useGuest();
  const [pending, setPending] = useState<GuestProgress | null>(null);
  const [message, setMessage] = useState("");
  const selection = useRef(0);
  const fileInput = useRef<HTMLInputElement>(null);

  function download() {
    const blob = new Blob([createGuestBackup(profile)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "algoascend-progress.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function readFile(file?: File) {
    const chosen = ++selection.current;
    setPending(null);
    setMessage("");
    if (!file) return;
    const data = file.size <= guestBackupLimit
      ? await file.text().then(parseGuestBackup, () => null) : null;
    if (selection.current !== chosen) return;
    setPending(data);
    const count = data?.completed.length ?? 0;
    setMessage(data
      ? `Backup ready with ${count} completed ${count === 1 ? "lesson" : "lessons"}. Restore it to apply its learning preferences and merge its progress.`
      : "Choose a valid AlgoAscend backup up to 1 MB.");
  }

  function restore() {
    if (!pending) return;
    const saved = updateGuest(local => mergeGuestBackup(local, pending), undefined, false);
    setPending(null);
    setMessage(saved ? "Learning progress restored." : "Progress restored for this session. Download a backup to keep it.");
    if (fileInput.current) {
      fileInput.current.value = "";
      fileInput.current.focus();
    }
  }

  return <section className="surface" aria-labelledby="backup-heading">
    <h2 id="backup-heading">Learning progress backup</h2>
    <p>Move your settings, completed work, and mistake notes to another browser with a backup file.</p>
    <div className="rehearsal-actions backup-actions">
      <button className="button secondary" type="button" onClick={download}><Download size={16} aria-hidden="true"/> Download backup</button>
    </div>
    <details>
      <summary>Restore from a backup</summary>
      <label className="backup-file">AlgoAscend backup file
        <input type="file" accept=".json,application/json" ref={fileInput} onChange={event => {
          void readFile(event.target.files?.[0]);
        }}/>
      </label>
      <button className="button primary backup-actions" type="button" disabled={!pending} onClick={restore}>Restore progress</button>
      <p className="backup-status" role="status">{message}</p>
    </details>
  </section>;
}
