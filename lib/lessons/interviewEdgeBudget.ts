import { defineTopics } from "./define.ts";

export const interviewEdgeBudget = defineTopics([{
  id: "routes-with-an-edge-budget",
  stage: 14,
  title: "Interview drill: cheapest route with a hop limit",
  objective: "Keep hop count in the state and prevent one DP round from using multiple edges.",
  prerequisites: "Directed weighted graphs, edge relaxation, and rolling DP arrays.",
  analogy: "The cheapest delivery route may use more transfers than your shipment is allowed.",
  explanation: "Let the previous array store best costs using at most t edges. Copy it so that all shorter routes remain eligible. For every edge u → v, offer previous[u] plus its cost to the new value at v. Read only from the previous array throughout that round. This adds at most one new edge per route, regardless of the order of the input edges.",
  invariant: "After t rounds, each entry is the cheapest route from the start using at most t edges, or infinity if unreachable. Every eligible route either already fit in the previous budget or extends a route from that round by one edge.",
  pseudocode: "previous = infinity everywhere except previous[1] = 0\nrepeat k times:\n  next = copy(previous)\n  for each (u, v, cost) with previous[u] finite:\n    next[v] = min(next[v], previous[u] + cost)\n  previous = next\nprint previous[n], or -1 if infinite",
  time: "O(n + m + k(n + m)) for k relaxation rounds",
  space: "O(n + m) for two cost arrays and the input edges",
  trace: [
    ["Budget 0: [0, infinity, infinity, infinity]", "Only the departure hub is reachable without using an edge."],
    ["Budget 1: [0, 8, 1, 20]", "Use the direct edges from hub 1. The price of 8 to hub 2 is higher than the two-edge alternative, but uses fewer hops."],
    ["Budget 2: [0, 2, 1, 9]", "Hub 2 improves to two via hub 3. The route to hub 4 still has to use the previous price of eight at hub 2, so the result is nine."],
    ["With a third edge the cost could drop to 3", "Taking 1 → 3 → 2 → 4 is cheaper, but exceeds the specified budget."],
  ],
  misconception: "Updating a single array in place can chain several edges in one round.",
  debug: "Use a two-edge chain in input order with a one-edge budget. The destination should remain unreachable.",
  fill: "Why is copying the previous array important when a cheaper route uses fewer than k edges?",
  edgeCases: ["A zero-edge route reaches only its start.", "A destination can be unreachable within the budget even when the unrestricted graph connects it.", "Parallel edges can be processed independently."],
  revision: "State whether k counts edges or intermediate stops before implementing the recurrence.",
  further: "Keep a predecessor per layer to recover the route while respecting the hop budget.",
  quiz: {
    question: "Which cost array may supply the starting cost for an edge in round t?",
    answers: ["Only the array from round t − 1", "Only values already updated in round t", "Either one because the edges are directed"],
    correct: 0,
    feedback: "The previous layer has at most t − 1 edges. Using a new value could silently extend a route beyond t edges.",
  },
  practice: {
    title: "Find the cheapest shipment within a transfer budget",
    description: "Find the cheapest directed route from hub 1 to hub n that uses at most k edges. The budget counts edges, including the final edge into the destination.",
    format: "Read n, m, and k, then m triples u v cost. Print the minimum cost, or -1 if there is no eligible route.",
    constraints: "1 ≤ n ≤ 200, 0 ≤ m ≤ 1000, 0 ≤ k ≤ 200, 1 ≤ u,v ≤ n, and 0 ≤ cost ≤ 10⁶.",
    input: "4 5 2\n1 3 1\n3 2 1\n2 4 1\n1 2 8\n1 4 20\n",
    output: "9\n",
    hints: ["Define best costs for at most one more edge per round.", "Keep the previous costs intact while evaluating edges. The cheapest intermediate arrival in the new layer might have no hops left."],
  },
  code: {
    c: String.raw`#include <stdio.h>
#include <string.h>

typedef struct {
    int from, to, cost;
} Edge;

int main(void) {
    const int inf = 1000000000;
    int n, m, k, previous[201], next[201];
    Edge edges[1000];
    if (scanf("%d%d%d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < m; i++) {
        scanf("%d%d%d", &edges[i].from, &edges[i].to, &edges[i].cost);
    }
    for (int v = 0; v <= n; v++) previous[v] = inf;
    previous[1] = 0;
    for (int round = 0; round < k; round++) {
        memcpy(next, previous, (n + 1) * sizeof previous[0]);
        for (int i = 0; i < m; i++) {
            Edge edge = edges[i];
            if (previous[edge.from] == inf) continue;
            int candidate = previous[edge.from] + edge.cost;
            if (candidate < next[edge.to]) next[edge.to] = candidate;
        }
        memcpy(previous, next, (n + 1) * sizeof previous[0]);
    }
    printf("%d\n", previous[n] == inf ? -1 : previous[n]);
    return 0;
}`,
    python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, m, k = next(tokens), next(tokens), next(tokens)
edges = [(next(tokens), next(tokens), next(tokens)) for _ in range(m)]
inf = 10**9
previous = [inf] * (n + 1)
previous[1] = 0
for _ in range(k):
    updated = previous.copy()
    for u, v, cost in edges:
        if previous[u] == inf:
            continue
        updated[v] = min(updated[v], previous[u] + cost)
    previous = updated
print(-1 if previous[n] == inf else previous[n])`,
    java: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        final int inf = 1_000_000_000;
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] edges = new int[m][3];
        for (int[] edge : edges) {
            edge[0] = in.nextInt();
            edge[1] = in.nextInt();
            edge[2] = in.nextInt();
        }
        int[] previous = new int[n + 1];
        Arrays.fill(previous, inf);
        previous[1] = 0;
        for (int round = 0; round < k; round++) {
            int[] next = previous.clone();
            for (int[] edge : edges) {
                int u = edge[0], v = edge[1];
                if (previous[u] != inf) next[v] = Math.min(next[v], previous[u] + edge[2]);
            }
            previous = next;
        }
        System.out.println(previous[n] == inf ? -1 : previous[n]);
    }
}`,
  },
}]);
