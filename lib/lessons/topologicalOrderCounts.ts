import { defineTopics } from "./define.ts";

export const topologicalOrderCounts = defineTopics([{
  id: "counting-topological-orders-with-subsets",
  stage: 9,
  title: "Count topological orders with subset DP",
  objective: "Merge ordering prefixes that have chosen the same tasks and count every legal completion.",
  prerequisites: "Topological sorting, bitmasks, and counting DP.",
  analogy: "If two schedules have completed the same dishes, the remaining prerequisites are the same even if the dishes were cooked in different orders.",
  explanation: "Store a bitmask of immediate predecessors for each vertex. A DP state stores which vertices have already been placed. To append a new vertex, check that it is absent and that every predecessor is present. Add the current count to the larger subset. The empty schedule has count one.",
  invariant: "For each processed mask, dp[mask] counts all valid prefixes with exactly those vertices. The available choices depend only on the set of already placed vertices. Each prefix in the destination has one last vertex, so transitions count each prefix once.",
  pseudocode: "dp[0] = 1\nfor mask in increasing numeric order:\n  for each vertex v outside mask:\n    if predecessors[v] is a subset of mask:\n      dp[mask with v] += dp[mask]\nreturn dp[full mask]",
  time: "O(n × 2ⁿ + m) for states and predecessor masks",
  space: "O(2ⁿ + n), excluding input buffering",
  trace: [
    ["Dependencies 1 → 3 and 2 → 3", "From the empty set you may append 1 or 2. Task 3 needs both."],
    ["After one step: {1} and {2}", "Each singleton state has one prefix."],
    ["After two steps: {1, 2} has count 2", "Both [1, 2] and [2, 1] lead to this state."],
    ["Append 3: the full set has count 2", "The same remaining choice extends both valid prefixes."],
  ],
  misconception: "The mask describes the placed set. It does not identify a single ordering, so contribute counts rather than Boolean flags.",
  debug: "Three independent tasks have six orders. A Boolean DP gives one and loses the multiplicity.",
  fill: "Why does iterating masks in increasing numeric order process every predecessor state first?",
  edgeCases: ["A cycle leaves the full state unreachable.", "Repeated edges set the same predecessor bit.", "Independent tasks yield n! orders."],
  revision: "A newly placed vertex must be distinct from all vertices already in the prefix.",
  further: "Use the counts for each remaining subset to sample a topological order uniformly.",
  quiz: {
    question: "How many orders satisfy 1 → 3 and 2 → 3?",
    answers: ["1", "2", "6"],
    correct: 1,
    feedback: "Tasks 1 and 2 can occur in either order, and task 3 must be last.",
  },
  practice: {
    title: "Count the workshop schedules",
    description: "Count permutations of the tasks in which the source of every given dependency appears before its target. Print 0 if no valid order exists.",
    format: "Read n and m followed by m pairs of one-based task IDs. Print the exact count.",
    constraints: "1 ≤ n ≤ 16 and 0 ≤ m ≤ 256. Repeated edges and self-loops may appear.",
    input: "3 2\n1 3\n2 3\n",
    output: "2\n",
    hints: ["Each state represents the set of tasks placed so far.", "A task can be next only if its predecessor mask is contained in the placed mask.", "Use 64-bit counts because 16! exceeds a signed 32-bit integer."],
  },
  code: {
    c: `#include <stdio.h>

enum { LIMIT = 16 };
static int predecessors[LIMIT];
static long long dp[1 << LIMIT];

int main(void) {
    int n, m;
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int edge = 0; edge < m; edge++) {
        int u, v;
        scanf("%d%d", &u, &v);
        predecessors[v - 1] |= 1 << (u - 1);
    }
    int states = 1 << n;
    dp[0] = 1;
    for (int mask = 0; mask < states; mask++) {
        if (!dp[mask]) continue;
        for (int v = 0; v < n; v++) {
            int bit = 1 << v;
            if (!(mask & bit) && (predecessors[v] & mask) == predecessors[v])
                dp[mask | bit] += dp[mask];
        }
    }
    printf("%lld\\n", dp[states - 1]);
    return 0;
}`,
    python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(tokens), next(tokens)
predecessors = [0] * n
for _ in range(m):
    u, v = next(tokens) - 1, next(tokens) - 1
    predecessors[v] |= 1 << u
dp = [0] * (1 << n)
dp[0] = 1
for mask, ways in enumerate(dp):
    if not ways:
        continue
    for v, required in enumerate(predecessors):
        bit = 1 << v
        if not (mask & bit) and required & mask == required:
            dp[mask | bit] += ways
print(dp[-1])`,
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[] predecessors = new int[n];
        for (int edge = 0; edge < m; edge++) {
            int u = in.nextInt() - 1, v = in.nextInt() - 1;
            predecessors[v] |= 1 << u;
        }
        long[] dp = new long[1 << n];
        dp[0] = 1;
        for (int mask = 0; mask < dp.length; mask++) {
            if (dp[mask] == 0) continue;
            for (int v = 0; v < n; v++) {
                int bit = 1 << v;
                if ((mask & bit) == 0 && (predecessors[v] & mask) == predecessors[v])
                    dp[mask | bit] += dp[mask];
            }
        }
        System.out.println(dp[dp.length - 1]);
    }
}`,
  },
}]);
