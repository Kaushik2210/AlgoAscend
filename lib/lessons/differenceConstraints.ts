import { defineTopics } from "./define.ts";

export const differenceConstraints = defineTopics([{
  id: "difference-constraints",
  stage: 6,
  title: "Difference constraints and negative cycles",
  objective: "Model a system of relative upper bounds as a graph and detect contradictions.",
  prerequisites: "Weighted directed graphs and Bellman–Ford relaxation.",
  analogy: "Each pair of clocks comes with a bound on how far one reading may lead the other.",
  explanation: "Rewrite x[v] − x[u] ≤ w as x[v] ≤ x[u] + w, then encode it as an edge u → v with weight w. Start all distances at zero, which has the same effect as connecting a new source to every vertex with zero-weight edges. Relax all constraints until a full pass makes no changes. If an update is still possible on pass n, a negative cycle makes the bounds contradictory.",
  invariant: "When no edge can relax, every inequality holds for the distance labels. A negative cycle certifies impossibility because adding its inequalities cancels all variables and leaves zero bounded above by a negative sum.",
  pseudocode: "distance = n zeros\nfor pass from 1 through n:\n  for each (u, v, w): relax distance[v] with distance[u] + w\n  if nothing changed: return POSSIBLE\nreturn IMPOSSIBLE",
  time: "O(n + m + nm) time in the worst case, with early termination at a fixed point",
  space: "O(n + m) for labels and constraints",
  trace: [
    ["Bounds: x[2] − x[1] ≤ −2, x[3] − x[2] ≤ 4", "Start with [0, 0, 0]. The first inequality lowers x[2] to −2, and the second already holds."],
    ["Add x[1] − x[3] ≤ −3", "The extra edge lowers x[1] to −3, so the first inequality must tighten again."],
    ["Cycle sum: −2 + 4 − 3 = −1", "Going around the cycle forces zero to be at most −1. No assignment exists."],
  ],
  misconception: "Starting from just one original vertex can miss a conflicting cycle in a different component.",
  debug: "Include a disconnected negative self-loop to check that every component is considered.",
  fill: "What edge direction encodes x[1] − x[4] ≤ 7?",
  edgeCases: ["No constraints are feasible with every variable zero.", "A negative self-loop is immediately contradictory.", "A zero-weight cycle can be feasible because the test only updates strictly smaller labels."],
  revision: "Explain why a fixed point is a feasible assignment and why a negative cycle proves impossibility.",
  further: "Encode an equality x[v] − x[u] = w as two inequalities.",
  quiz: {
    question: "If x[2] − x[1] ≤ 3 and x[1] − x[2] ≤ −4, can both hold?",
    answers: ["Yes, with equal variables", "No, the bounds sum to a contradiction", "Yes, if x[1] is negative"],
    correct: 1,
    feedback: "Adding the inequalities cancels the variables and gives 0 ≤ −1.",
  },
  practice: {
    title: "Check whether clock offset bounds can coexist",
    description: "Determine whether integers x[1] through x[n] can satisfy all relative clock bounds.",
    format: "Read n and m, then m triples u v w representing x[v] − x[u] ≤ w. Print POSSIBLE if all bounds can hold, or IMPOSSIBLE otherwise.",
    constraints: "1 ≤ n ≤ 200, 0 ≤ m ≤ 1000, 1 ≤ u,v ≤ n, and |w| ≤ 10⁶.",
    input: "3 3\n1 2 -2\n2 3 4\n3 1 -3\n",
    output: "IMPOSSIBLE\n",
    hints: ["Convert each bound to an edge and initialize every distance to zero.", "A complete pass with no change gives a solution. A change on pass n means there is a negative cycle."],
  },
  code: {
    c: String.raw`#include <stdio.h>

typedef struct {
    int from, to, weight;
} Edge;

int main(void) {
    int n, m;
    long long distance[201] = {0};
    Edge edges[1000];
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) {
        scanf("%d%d%d", &edges[i].from, &edges[i].to, &edges[i].weight);
    }
    for (int pass = 0; pass < n; pass++) {
        int changed = 0;
        for (int i = 0; i < m; i++) {
            Edge edge = edges[i];
            long long bound = distance[edge.from] + edge.weight;
            if (bound < distance[edge.to]) {
                distance[edge.to] = bound;
                changed = 1;
            }
        }
        if (!changed) {
            puts("POSSIBLE");
            return 0;
        }
    }
    puts("IMPOSSIBLE");
    return 0;
}`,
    python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(tokens), next(tokens)
edges = [(next(tokens), next(tokens), next(tokens)) for _ in range(m)]
distance = [0] * (n + 1)
for _ in range(n):
    changed = False
    for u, v, weight in edges:
        bound = distance[u] + weight
        if bound < distance[v]:
            distance[v] = bound
            changed = True
    if not changed:
        print("POSSIBLE")
        break
else:
    print("IMPOSSIBLE")`,
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[][] edges = new int[m][3];
        for (int[] edge : edges) {
            for (int i = 0; i < edge.length; i++) edge[i] = in.nextInt();
        }
        long[] distance = new long[n + 1];
        for (int pass = 0; pass < n; pass++) {
            boolean changed = false;
            for (int[] edge : edges) {
                int u = edge[0], v = edge[1];
                long bound = distance[u] + edge[2];
                if (bound < distance[v]) {
                    distance[v] = bound;
                    changed = true;
                }
            }
            if (!changed) {
                System.out.println("POSSIBLE");
                return;
            }
        }
        System.out.println("IMPOSSIBLE");
    }
}`,
  },
}]);
