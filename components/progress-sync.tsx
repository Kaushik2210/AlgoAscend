"use client";

import { useEffect, useSyncExternalStore } from "react";
import { authClient } from "@/lib/auth-client";
import { applyAccountProgress, bindProgressAccount, readAccountProgress, subscribeProgress } from "@/lib/guest";
import { validProgress } from "@/lib/guest-backup";
import { progressChanged } from "@/lib/progress-sync";

const syncEvent = "algoascend-sync-status";
let status = "Connecting to progress sync…";

function setStatus(message: string) {
  if (status === message) return;
  status = message;
  window.dispatchEvent(new Event(syncEvent));
}

function subscribeStatus(listener: () => void) {
  window.addEventListener(syncEvent, listener);
  return () => window.removeEventListener(syncEvent, listener);
}

export function useProgressStatus() {
  return useSyncExternalStore(subscribeStatus, () => status, () => "");
}

export function ProgressSync() {
  const { data, isPending, error } = authClient.useSession();
  const userId = data?.user?.id ?? null;

  useEffect(() => {
    if (isPending || error) return;
    bindProgressAccount(userId);
    if (!userId) {
      setStatus("Connecting to progress sync…");
      return;
    }

    let active = true;
    let sending = false;
    let timer = 0;
    const abort = new AbortController();

    function queue() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => void sync(), 400);
    }

    async function sync() {
      if (!active || sending || !userId || !navigator.onLine) return;
      sending = true;
      const { base, progress } = readAccountProgress(userId);
      const dirty = progressChanged(base, progress);
      try {
        const response = await fetch("/api/progress", {
          method: dirty ? "POST" : "GET",
          headers: dirty ? { "content-type": "application/json" } : undefined,
          body: dirty ? JSON.stringify({ userId, base, progress }) : undefined,
          cache: "no-store",
          signal: abort.signal,
        });
        if (!response.ok) throw new Error("Sync failed");
        const payload = await response.json();
        if (active && payload.userId === userId && validProgress(payload.progress)) {
          applyAccountProgress(userId, progress, payload.progress);
          setStatus("Progress synced.");
          const pending = readAccountProgress(userId);
          if (progressChanged(pending.base, pending.progress)) queue();
        }
      } catch {
        if (active) setStatus("Sync will retry. Progress is saved in this browser.");
      } finally {
        sending = false;
      }
    }

    function pendingChanges() {
      if (!userId) return;
      const { base, progress } = readAccountProgress(userId);
      if (progressChanged(base, progress)) {
        setStatus("Saving progress…");
        queue();
      }
    }

    const unsubscribe = subscribeProgress(pendingChanges);
    const poll = window.setInterval(() => void sync(), 15_000);
    window.addEventListener("focus", queue);
    window.addEventListener("online", queue);
    void sync();
    return () => {
      active = false;
      abort.abort();
      unsubscribe();
      window.clearTimeout(timer);
      window.clearInterval(poll);
      window.removeEventListener("focus", queue);
      window.removeEventListener("online", queue);
    };
  }, [userId, isPending, error]);
  return null;
}
