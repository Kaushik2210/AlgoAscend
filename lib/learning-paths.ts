export const learningPaths = {
  foundations: {
    title:"Programming foundations",
    nodes:[
      { id:"input-output", requires:[] },
      { id:"running-total", requires:["input-output"] },
      { id:"linear-search", requires:["running-total"] },
      { id:"prefix-sums", requires:["running-total"] },
      { id:"binary-search", requires:["linear-search"] },
      { id:"stable-counting-sort", requires:["prefix-sums"] },
      { id:"least-significant-digit-radix-sort", requires:["stable-counting-sort"] },
    ],
  },
  graphs: {
    title:"Graph algorithms",
    nodes:[
      { id:"graph-representations", requires:[] },
      { id:"breadth-first-search", requires:["graph-representations"] },
      { id:"binary-heaps", requires:[] },
      { id:"disjoint-set-union", requires:["graph-representations"] },
      { id:"dijkstra-shortest-path", requires:["breadth-first-search","binary-heaps"] },
      { id:"counting-unweighted-shortest-paths", requires:["breadth-first-search"] },
      { id:"kruskal-spanning-tree", requires:["disjoint-set-union"] },
      { id:"bottleneck-path-threshold-connectivity", requires:["kruskal-spanning-tree"] },
    ],
  },
  interviews: {
    title:"Technical interviews",
    nodes:[
      { id:"fixed-sliding-window", requires:[] },
      { id:"variable-sliding-window", requires:["fixed-sliding-window"] },
      { id:"frequency-maps", requires:[] },
      { id:"interview-unique-window", requires:["variable-sliding-window","frequency-maps"] },
      { id:"prefix-sums", requires:[] },
      { id:"interview-prefix-map", requires:["prefix-sums","frequency-maps"] },
      { id:"interview-two-pointers", requires:[] },
      { id:"two-pointers-water-retention", requires:["interview-two-pointers"] },
    ],
  },
  contests: {
    title:"Competitive programming",
    nodes:[
      { id:"recursion-and-growth", requires:[] },
      { id:"xor-bitmasks", requires:[] },
      { id:"subset-backtracking", requires:["recursion-and-growth"] },
      { id:"bitmask-dp", requires:["xor-bitmasks","subset-backtracking"] },
      { id:"sum-over-subsets-zeta-transform", requires:["bitmask-dp"] },
      { id:"euclidean-algorithm", requires:[] },
      { id:"inclusion-exclusion", requires:[] },
      { id:"mobius-inversion-coprime-pairs", requires:["euclidean-algorithm","inclusion-exclusion"] },
    ],
  },
} as const;
export type LearningPath = keyof typeof learningPaths;

export function pathStatus(id:string, requires:readonly string[], completed:Set<string>, seen:Set<string>, due:Set<string>) {
  if (due.has(id)) return "Review due";
  if (completed.has(id)) return "Complete";
  if (seen.has(id)) return "In progress";
  if (requires.some(item=>!completed.has(item))) return "Preparation suggested";
  return "Ready";
}
