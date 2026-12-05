import type { Language } from "./curriculum.ts";

export type PracticeMetrics = {
  byLanguage: Partial<Record<Language,{attempts:number; accepted:number}>>;
  hints: number;
  helped: string[];
  firstSolves: Record<string,"assisted"|"independent">;
};
export const emptyMetrics: PracticeMetrics = { byLanguage:{}, hints:0, helped:[], firstSolves:{} };

export function recordPracticeHelp(metrics:PracticeMetrics, problem:string, hint:boolean): PracticeMetrics {
  return {
    ...metrics,
    hints: metrics.hints + Number(hint),
    helped: metrics.helped.includes(problem) ? metrics.helped : [...metrics.helped,problem],
  };
}

export function addPracticeResult(metrics:PracticeMetrics, problem:string, language:Language, accepted:boolean, first:boolean): PracticeMetrics {
  const previous = metrics.byLanguage[language] ?? {attempts:0, accepted:0};
  return {
    ...metrics,
    byLanguage: {...metrics.byLanguage,[language]:{attempts:previous.attempts+1,accepted:previous.accepted+Number(accepted)}},
    firstSolves: accepted && first ? {
      ...metrics.firstSolves, [problem]:metrics.helped.includes(problem)?"assisted":"independent",
    } : metrics.firstSolves,
  };
}
