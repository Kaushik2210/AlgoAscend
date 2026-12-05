export const curriculumLevels = ["Foundations","Core","Advanced"] as const;

export function curriculumLevel(stage: number) {
  return curriculumLevels[stage < 4 ? 0 : stage < 11 ? 1 : 2];
}

export type StudyCounts = { lessons: number; solves: number; reviews: number };
export type StudyActivity = Record<string, StudyCounts>;

export function studyDay(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => String(part).padStart(index === 0 ? 4 : 2, "0")).join("-");
}

export function studyWeek(today: Date) {
  return Array.from({ length: 7 }, (_, index) =>
    studyDay(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6 + index)));
}

export function addStudyActivity(activity: StudyActivity, today: Date, change: StudyCounts) {
  if (!(change.lessons || change.solves || change.reviews)) return activity;
  const date = studyDay(today);
  const cutoff = studyDay(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 34));
  const current = activity[date];
  return {
    ...Object.fromEntries(Object.entries(activity).filter(([key]) => key >= cutoff)),
    [date]: {
      lessons: (current?.lessons ?? 0) + change.lessons,
      solves: (current?.solves ?? 0) + change.solves,
      reviews: (current?.reviews ?? 0) + change.reviews,
    },
  };
}

export function dailyChallenge<T extends { id: string; problem: string; stage: number }>(
  lessons: T[], date: string, completed: string[], solved: string[], stage: number,
) {
  const remaining = lessons.filter(lesson => !solved.includes(lesson.problem));
  const prepared = remaining.filter(lesson => completed.includes(lesson.id) && lesson.stage === stage);
  const nearby = remaining.filter(lesson => lesson.stage === stage);
  const pool = prepared.length ? prepared : nearby.length ? nearby : remaining;
  const offset = Math.floor(Date.parse(date) / 86_400_000);
  return pool[((offset % pool.length) + pool.length) % pool.length];
}
