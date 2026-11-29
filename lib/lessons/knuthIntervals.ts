import { defineTopics } from "./define.ts";

export const knuthIntervals = defineTopics([
  {
    "id": "knuth-optimization",
    "stage": 9,
    "title": "Knuth optimization for interval DP",
    "objective": "Reduce adjacent-pile merge DP from cubic to quadratic time by bounding split positions.",
    "prerequisites": "Interval DP, prefix sums, and minimizing split points.",
    "analogy": "For a slightly larger interval, search for the best split between the best splits of its two neighboring smaller intervals.",
    "explanation": "Merging adjacent piles of total weight W costs W. The standard interval recurrence tries every final split. With nonnegative weights, interval sums are monotone under containment and satisfy the quadrangle inequality with equality. This gives Knuth’s monotone split guarantee. Choose the largest minimizing split consistently and search between opt[l][r−1] and opt[l+1][r], intersected with valid splits.",
    "invariant": "Shorter intervals already hold exact costs and largest minimizing splits. The monotone guarantee places a largest minimizer for the next interval inside the two neighboring bounds.",
    "pseudocode": "dp[i][i]=0 and opt[i][i]=i\nfor each increasing interval length:\n  search k from opt[l][r−1] to min(r−1,opt[l+1][r])\n  minimize dp[l][k]+dp[k+1][r]+sum(l,r)\n  on ties retain the largest k",
    "time": "O(n²) because the widths of the bounded search windows telescope across the intervals of each length",
    "space": "O(n²) for costs and split choices",
    "trace": [
      [
        "Piles [1,2,3]",
        "Costs for the two length-two intervals are 3 and 5."
      ],
      [
        "Their best split positions are 0 and 1",
        "These bounds determine the allowed search for [0,2]."
      ],
      [
        "Split at 0 costs 5+6=11",
        "Merge the two right piles first."
      ],
      [
        "Split at 1 costs 3+6=9",
        "The exact optimum is 9. Save split 1 for larger intervals."
      ]
    ],
    "misconception": "Narrowing the search for arbitrary interval DP can discard the true optimum. Prove the required cost conditions first.",
    "debug": "Try all zero weights to exercise tie handling and a single pile to check the diagonal base case.",
    "fill": "Which two shorter intervals supply the split bounds for [l,r]?",
    "edgeCases": [
      "A single pile needs no merges.",
      "Zero weights create ties, so use the same tie rule throughout.",
      "Use 64-bit costs to support large totals."
    ],
    "revision": "Which cost properties of nonnegative segment sums support the Knuth guarantee?",
    "further": "Compare both implementations on randomized nonnegative piles before using the optimized recurrence elsewhere.",
    "quiz": {
      "question": "If opt[l][r−1] is 4 and opt[l+1][r] is 7, where can the largest optimum lie?",
      "answers": [
        "Only at 4 or 7",
        "Anywhere from 4 through 7, subject to valid splits",
        "Anywhere in the full interval regardless of those bounds"
      ],
      "correct": 1,
      "feedback": "The monotone split guarantee bounds the optimum inclusively by both neighboring choices."
    },
    "practice": {
      "title": "Merge adjacent archive piles",
      "description": "Find the minimum total cost to merge all adjacent piles into one. Merging two neighboring piles costs their combined weight.",
      "format": "Read n and n nonnegative weights. Print the minimum total cost.",
      "constraints": "1 ≤ n ≤ 300 and 0 ≤ weight ≤ 10⁵.",
      "input": "3\n1 2 3\n",
      "output": "9\n",
      "hints": [
        "Save the optimizing split alongside each cost.",
        "Intersect the Knuth window with l≤k<r."
      ]
    },
    code: {
      c: `#include <stdio.h>
static long long dp[300][300], prefix[301];
static int opt[300][300];
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        int w; scanf("%d", &w);
        prefix[i + 1] = prefix[i] + w; opt[i][i] = i;
    }
    for (int len = 2; len <= n; len++) for (int l = 0; l + len <= n; l++) {
        int r = l + len - 1, hi = opt[l + 1][r];
        if (hi >= r) hi = r - 1;
        long long best = 1000000000000000000LL, sum = prefix[r + 1] - prefix[l];
        for (int k = opt[l][r - 1]; k <= hi; k++) {
            long long candidate = dp[l][k] + dp[k + 1][r] + sum;
            if (candidate <= best) { best = candidate; opt[l][r] = k; }
        }
        dp[l][r] = best;
    }
    printf("%lld\\n", dp[0][n - 1]);
    return 0;
}`,
      python: `from itertools import accumulate
n = int(input())
prefix = list(accumulate(map(int, input().split()), initial=0))
dp = [[0] * n for _ in range(n)]
opt = [[0] * n for _ in range(n)]
for i in range(n):
    opt[i][i] = i
for length in range(2, n + 1):
    for l in range(n - length + 1):
        r = l + length - 1
        total = prefix[r + 1] - prefix[l]
        best = 10**18
        for k in range(opt[l][r - 1], min(r - 1, opt[l + 1][r]) + 1):
            candidate = dp[l][k] + dp[k + 1][r] + total
            if candidate <= best:
                best, opt[l][r] = candidate, k
        dp[l][r] = best
print(dp[0][-1])`,
      java: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt();
        long[] prefix = new long[n + 1];
        long[][] dp = new long[n][n];
        int[][] opt = new int[n][n];
        for (int i = 0; i < n; i++) { prefix[i + 1] = prefix[i] + in.nextInt(); opt[i][i] = i; }
        for (int len = 2; len <= n; len++) for (int l = 0; l + len <= n; l++) {
            int r = l + len - 1, hi = Math.min(r - 1, opt[l + 1][r]);
            long best = Long.MAX_VALUE, sum = prefix[r + 1] - prefix[l];
            for (int k = opt[l][r - 1]; k <= hi; k++) {
                long candidate = dp[l][k] + dp[k + 1][r] + sum;
                if (candidate <= best) { best = candidate; opt[l][r] = k; }
            }
            dp[l][r] = best;
        }
        System.out.println(dp[0][n - 1]);
    }
}`,
    },
  }
]);
