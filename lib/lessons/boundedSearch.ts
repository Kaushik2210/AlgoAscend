import { defineTopics } from "./define.ts";

export const boundedSearch = defineTopics([
  {
    "id": "subsequence-branch-and-bound",
    "stage": 7,
    "title": "Subsequence search and branch and bound",
    "objective": "Search fixed-size index combinations and prove when a whole recursion branch cannot improve the answer.",
    "prerequisites": "Subsets, recursion trees, and suffix sums.",
    "analogy": "Build a crate from exactly k items. If even the combined weight of everything left cannot beat the best crate, skip that aisle.",
    "explanation": "At index i, include or skip the item. The include choices form a subsequence in original index order, and stopping after exactly k items enumerates fixed-size combinations. Track the best legal total. Prune if the selection already exceeds capacity, too few items remain, or the current total plus the sum of all remaining weights cannot improve the best. Nonnegative weights make all three tests sound.",
    "invariant": "A state describes one subsequence of the processed prefix, with an exact remaining selection count. Its current total plus the unprocessed suffix sum is an upper bound on all descendants’ totals.",
    "pseudocode": "search(index,needed,total):\n  reject overweight states\n  if needed=0: improve best and return\n  prune if insufficient items remain or upper bound ≤ best\n  recurse by including and by skipping the next item",
    "time": "O(2ⁿ) in the worst case, with pruned subtrees omitted",
    "space": "O(n) for suffix sums and recursion depth",
    "trace": [
      [
        "Weights [4,3,2], k=2, capacity 6",
        "Try including the first weight."
      ],
      [
        "Include 4 and 3",
        "Seven exceeds capacity. Prune immediately."
      ],
      [
        "Include 4 and 2",
        "Six is feasible. Save it as the best."
      ],
      [
        "Skip 4",
        "The remaining suffix sums to five. This branch cannot improve six."
      ]
    ],
    "misconception": "A branch-and-bound estimate must be optimistic. An underestimate can prune the optimum.",
    "debug": "Check k=0, an impossible capacity, and an input containing duplicate weights.",
    "fill": "What upper bound can be formed from current weight and the remaining suffix sum?",
    "edgeCases": [
      "Choose exactly zero items for a total of zero.",
      "Print −1 when no feasible selection exists.",
      "Duplicate values at different positions remain separate choices."
    ],
    "revision": "Why does this pruning depend on every weight being nonnegative?",
    "further": "Tighten the upper bound by summing only the largest needed weights in the remaining suffix.",
    "quiz": {
      "question": "The best is 10 and a branch can reach at most 9. What should the search do?",
      "answers": [
        "Prune it",
        "Replace the best with 9",
        "Continue to prove 9 is attainable"
      ],
      "correct": 0,
      "feedback": "The bound already proves every completion of the branch is worse than the incumbent."
    },
    "practice": {
      "title": "Fill a crate with exactly k items",
      "description": "Choose exactly k item indices so their total is at most capacity and as large as possible.",
      "format": "Read n k capacity, then n weights. Print the maximum feasible total or −1.",
      "constraints": "0 ≤ k ≤ n ≤ 18, 0 ≤ capacity ≤ 10⁶, and 0 ≤ weight ≤ 10⁵.",
      "input": "3 2 6\n4 3 2\n",
      "output": "6\n",
      "hints": [
        "The suffix sum gives an optimistic upper bound.",
        "Check feasibility before updating the best."
      ]
    },
    code: {
      c: `#include <stdio.h>
static int n, capacity, best=-1, values[18], suffix[19];
static void search(int i,int needed,int total) {
    if(total>capacity) return;
    if(!needed) { if(total>best) best=total; return; }
    if(n-i<needed || total+suffix[i]<=best) return;
    search(i+1,needed-1,total+values[i]);
    search(i+1,needed,total);
}
int main(void) {
    int k;
    if(scanf("%d%d%d",&n,&k,&capacity)!=3) return 0;
    for(int i=0;i<n;i++) scanf("%d",&values[i]);
    for(int i=n-1;i>=0;i--) suffix[i]=suffix[i+1]+values[i];
    search(0,k,0);
    printf("%d\\n",best);
    return 0;
}`,
      python: `import sys
n, k, capacity, *values = map(int, sys.stdin.read().split())
suffix = [0] * (n + 1)
for i in range(n - 1, -1, -1):
    suffix[i] = suffix[i + 1] + values[i]
best = -1

def search(i, needed, total):
    global best
    if total > capacity:
        return
    if needed == 0:
        best = max(best, total)
        return
    if n - i < needed or total + suffix[i] <= best:
        return
    search(i + 1, needed - 1, total + values[i])
    search(i + 1, needed, total)

search(0, k, 0)
print(best)`,
      java: `import java.util.Scanner;
class Main {
    static int n, capacity, best=-1;
    static int[] values, suffix;
    static void search(int i,int needed,int total) {
        if(total>capacity) return;
        if(needed==0) { best=Math.max(best,total); return; }
        if(n-i<needed || total+suffix[i]<=best) return;
        search(i+1,needed-1,total+values[i]);
        search(i+1,needed,total);
    }
    public static void main(String[] args) {
        var in=new Scanner(System.in);
        n=in.nextInt();
        int k=in.nextInt();
        capacity=in.nextInt();
        values=new int[n]; suffix=new int[n+1];
        for(int i=0;i<n;i++) values[i]=in.nextInt();
        for(int i=n-1;i>=0;i--) suffix[i]=suffix[i+1]+values[i];
        search(0,k,0);
        System.out.println(best);
    }
}`,
    },
  }
]);
