import type { GuestProgress } from "./guest-backup.ts";

export const emptyProgress: GuestProgress = {
  language: "python", goal: "fundamentals", experience: "new", minutes: 15,
  completed: [], solved: [], reviews: {}, mistakes: {}, externalCompleted: [], patternsSolved: [],
};

function sameRecord<T extends object>(a: T | undefined, b: T): boolean {
  return !!a && Object.keys(a).length === Object.keys(b).length
    && Object.entries(b).every(([key, value]) => a[key as keyof T] === value);
}

function additions(remote: string[], base: string[], local: string[]) {
  const previous = new Set(base);
  return [...new Set([...remote, ...local.filter(id => !previous.has(id))])];
}

function sameItems(a: string[], b: string[]) {
  const set = new Set(a);
  return a.length === b.length && b.every(item => set.has(item));
}

function changedMap<T extends object>(a: Record<string, T>, b: Record<string, T>) {
  return Object.keys(a).length !== Object.keys(b).length
    || Object.entries(b).some(([id, value]) => !sameRecord(a[id], value));
}

export function progressChanged(a: GuestProgress, b: GuestProgress) {
  return a.language !== b.language || a.goal !== b.goal || a.minutes !== b.minutes || a.experience !== b.experience
    || !sameItems(a.completed, b.completed) || !sameItems(a.solved, b.solved)
    || !sameItems(a.externalCompleted, b.externalCompleted) || !sameItems(a.patternsSolved, b.patternsSolved)
    || changedMap(a.reviews, b.reviews) || changedMap(a.mistakes, b.mistakes);
}

export function applyProgressEdits(remote: GuestProgress, base: GuestProgress, local: GuestProgress): GuestProgress {
  const external = new Set(additions(remote.externalCompleted, base.externalCompleted, local.externalCompleted));
  for (const id of base.externalCompleted) if (!local.externalCompleted.includes(id)) external.delete(id);

  const reviews = { ...remote.reviews };
  for (const [id, review] of Object.entries(local.reviews)) {
    if (!sameRecord(base.reviews[id], review) && (!reviews[id] || review.attempts >= reviews[id].attempts)) {
      reviews[id] = review;
    }
  }
  const mistakes = { ...remote.mistakes };
  for (const [id, mistake] of Object.entries(local.mistakes)) {
    if (!sameRecord(base.mistakes[id], mistake) && (!mistakes[id] || mistake.updatedAt >= mistakes[id].updatedAt)) {
      mistakes[id] = mistake;
    }
  }

  return {
    language: base.language !== local.language ? local.language : remote.language,
    goal: base.goal !== local.goal ? local.goal : remote.goal,
    experience: base.experience !== local.experience ? local.experience : remote.experience,
    minutes: base.minutes !== local.minutes ? local.minutes : remote.minutes,
    completed: additions(remote.completed, base.completed, local.completed),
    solved: additions(remote.solved, base.solved, local.solved),
    patternsSolved: additions(remote.patternsSolved, base.patternsSolved, local.patternsSolved),
    externalCompleted: [...external],
    reviews, mistakes,
  };
}
