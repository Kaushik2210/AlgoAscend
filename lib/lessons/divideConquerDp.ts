import { defineTopics } from "./define.ts";

export const divideConquerDp = defineTopics([
  {
    "id": "divide-and-conquer-dp",
    "stage": 9,
    "title": "Divide-and-conquer DP optimization",
    "objective": "Compute a partition DP row faster when its minimizing split indices are monotone.",
    "prerequisites": "Prefix sums, partition DP, and divide and conquer.",
    "analogy": "Find the best breakpoint for the middle endpoint. Its answer gives a boundary for finding breakpoints on either side.",
    "explanation": "Partition nonnegative values into exactly g nonempty consecutive groups, each costing its sum squared. The previous DP row plus the next group’s cost determines one row of answers. The squared-sum cost is Monge. For four ordered boundaries, the difference of the crossed cost sum and the uncrossed one is twice the product of the two outer sums. It is nonnegative, so choosing the smallest minimizing split at each endpoint gives nondecreasing split positions.",
    "invariant": "When solving an interval of endpoints, the supplied split range contains their smallest minimizing splits. Finding the middle endpoint’s optimum bounds the right side below and the left side above.",
    "pseudocode": "compute one-group costs directly\nfor each newer row:\n  solve(left endpoint,right endpoint,smallest split,largest split)\n  at the midpoint, test the supplied splits smaller than its endpoint\n  recurse left with the winning split as upper bound\n  recurse right with the winning split as lower bound",
    "time": "O(g n log(n+1)) for g groups and n values",
    "space": "O(n) for prefix sums and two DP rows, plus logarithmic recursion depth",
    "trace": [
      [
        "Values [1,2,3,4], exactly two groups",
        "The one-group costs are [1,9,36,100] for nonempty prefixes."
      ],
      [
        "For all four values try splits after 1, 2, and 3 entries",
        "The total costs are 82, 58, and 52."
      ],
      [
        "The best split is after three entries",
        "A later endpoint could not use a smaller minimizing split under the Monge condition."
      ],
      [
        "Return 52",
        "The optimal group sums are 6 and 4. Divide and conquer uses the same recurrence with fewer candidates."
      ]
    ],
    "misconception": "The split restriction is valid only after establishing monotonicity. Negative input breaks the proof for this squared-sum cost.",
    "debug": "Compare with exhaustive splits on small arrays containing zeros and exactly n groups.",
    "fill": "Which bound changes when recursing into the earlier endpoints?",
    "edgeCases": [
      "Exactly one group uses the squared total directly.",
      "Exactly n groups uses one element per group.",
      "Choose the first minimizing split to keep ties consistent."
    ],
    "revision": "What does the Monge condition say about how the cheapest split changes with the endpoint?",
    "further": "Compare with a convex hull formulation for this particular recurrence.",
    "quiz": {
      "question": "The middle endpoint’s first minimizing split is 12. Which splits may be considered for endpoints to its right?",
      "answers": [
        "Only splits at most 12",
        "Splits at least 12, subject to feasibility",
        "Only split 12"
      ],
      "correct": 1,
      "feedback": "The minimizing splits are nondecreasing, so later endpoints cannot have a smaller first minimizer."
    },
    "practice": {
      "title": "Balance consecutive shipment groups",
      "description": "Partition the sequence into exactly g nonempty consecutive groups. Minimize the sum of squared group totals.",
      "format": "Read n g, then n nonnegative values. Print the minimum cost.",
      "constraints": "1 ≤ g ≤ n ≤ 180 and 0 ≤ value ≤ 1000.",
      "input": "4 2\n1 2 3 4\n",
      "output": "52\n",
      "hints": [
        "Use prefix sums for each group cost.",
        "Initialize a whole one-group row before applying the optimization."
      ]
    },
    code: {
      c: `#include <stdio.h>
static long long prefix[181], rows[2][181];
static int prior, next;
static long long square(long long x) { return x * x; }
static void solve(int left, int right, int start, int end) {
    if (left > right) return;
    int mid = (left + right) / 2, best_split = start;
    long long best = 1000000000000000000LL;
    for (int k = start; k <= end && k < mid; k++) {
        long long value = rows[prior][k] + square(prefix[mid] - prefix[k]);
        if (value < best) { best = value; best_split = k; }
    }
    rows[next][mid] = best;
    solve(left, mid - 1, start, best_split);
    solve(mid + 1, right, best_split, end);
}
int main(void) {
    int n, groups;
    if (scanf("%d%d", &n, &groups) != 2) return 0;
    for (int i = 1; i <= n; i++) {
        int value; scanf("%d", &value);
        prefix[i] = prefix[i - 1] + value;
        rows[0][i] = square(prefix[i]);
    }
    for (int count = 2; count <= groups; count++) {
        next = 1 - prior;
        solve(count, n, count - 1, n - 1);
        prior = next;
    }
    printf("%lld\\n", rows[prior][n]);
    return 0;
}`,
      python: `from itertools import accumulate
n, groups = map(int, input().split())
prefix = list(accumulate(map(int, input().split()), initial=0))
previous = [x * x for x in prefix]

def fill(left, right, start, end, current):
    if left > right:
        return
    mid = (left + right) // 2
    best, split = 10**18, start
    for k in range(start, min(end, mid - 1) + 1):
        score = previous[k] + (prefix[mid] - prefix[k])**2
        if score < best:
            best, split = score, k
    current[mid] = best
    fill(left, mid - 1, start, split, current)
    fill(mid + 1, right, split, end, current)

for count in range(2, groups + 1):
    current = [0] * (n + 1)
    fill(count, n, count - 1, n - 1, current)
    previous = current
print(previous[n])`,
      java: `import java.util.Scanner;
class Main {
    static long[] prefix;
    static long square(long x) { return x * x; }
    static void fill(int left, int right, int start, int end, long[] previous, long[] current) {
        if (left > right) return;
        int mid = (left + right) / 2, split = start;
        long best = Long.MAX_VALUE;
        for (int k = start; k <= end && k < mid; k++) {
            long score = previous[k] + square(prefix[mid] - prefix[k]);
            if (score < best) { best = score; split = k; }
        }
        current[mid] = best;
        fill(left, mid - 1, start, split, previous, current);
        fill(mid + 1, right, split, end, previous, current);
    }
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt(), groups = in.nextInt();
        prefix = new long[n + 1];
        long[] previous = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            prefix[i] = prefix[i - 1] + in.nextInt();
            previous[i] = square(prefix[i]);
        }
        for (int count = 2; count <= groups; count++) {
            long[] current = new long[n + 1];
            fill(count, n, count - 1, n - 1, previous, current);
            previous = current;
        }
        System.out.println(previous[n]);
    }
}`,
    },
  }
]);
