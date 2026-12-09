import { defineTopics } from "./define.ts";

export const directedCycleCosts = defineTopics([{
  id: "cheapest-directed-cycle-through-each-vertex",
  stage: 6,
  title: "Cheapest directed cycle through each vertex",
  objective: "Use all-pairs distances to price a nonempty return to every vertex.",
  prerequisites: "Directed weighted graphs and Floyd–Warshall.",
  analogy: "To plan a closed inspection trip from each depot, choose the first road and look up the cheapest way back.",
  explanation: "Store both the cheapest direct edge for each ordered pair and a separate shortest-distance matrix. Run Floyd–Warshall on the distance matrix with a zero diagonal. For each start u, try each actual outgoing edge u → v followed by a finite shortest route from v back to u. Take the minimum of those costs.",
  invariant: "The outgoing edge guarantees at least one edge. For v different from u, any cheapest return walk can be shortened to a simple path of no greater cost because weights are nonnegative. It meets u only at the end, so prepending u → v forms a simple cycle. A self-loop needs only the empty return path.",
  pseudocode: "edge = cheapest original edges, infinity when absent\ndist = copy(edge), with diagonal zero\nrun Floyd–Warshall on dist\nfor each u:\n  report min(edge[u][v] + dist[v][u]) over finite pairs, or −1",
  time: "O(n³ + m) for closure and cycle queries",
  space: "O(n²) for direct-edge and distance matrices, excluding input buffering",
  trace: [
    ["Edges 1 → 2 costs 4, 2 → 1 costs 6, 2 → 3 costs 1, 3 → 1 costs 2", "The direct round trip between vertices 1 and 2 costs 10."],
    ["Shortest return from 2 to 1 costs 3", "The route through vertex 3 improves the distance used to close the cycle."],
    ["Cycle costs: 7 7 7", "All three vertices are on the same cheapest cycle. Taking a first edge ensures that a zero diagonal never stands for a cycle by itself."],
  ],
  misconception: "Reading dist[u][u] gives the cost of the empty walk even when every actual cycle is costly.",
  debug: "Use a single directed edge and no return edge. Both cycle answers must be −1.",
  fill: "Why do we copy the original edges before allowing intermediate vertices?",
  edgeCases: ["A zero-cost cycle is a valid answer.", "A self-loop is a one-edge cycle.", "For parallel edges, only the cheapest edge matters."],
  revision: "Separate the mandatory first edge from the optional empty return. The reference uses a large finite sentinel: nonnegative cost sums with a sentinel cannot improve any distance, and twice the sentinel fits in 64 bits.",
  further: "On sparse graphs with nonnegative weights, compare with one Dijkstra search per start.",
  quiz: {
    question: "What is the cheapest nonempty return to vertex 1 in the trace?",
    answers: ["0", "7", "10"],
    correct: 1,
    feedback: "Take the edge to 2, then return via 3 for a total of 4 + 1 + 2.",
  },
  practice: {
    title: "Price one loop from every depot",
    description: "For each vertex, find the cheapest directed cycle containing it. Self-loops count as cycles, and a zero-edge route does not.",
    format: "Read n and m, then m triples u v cost with one-based IDs. Print one cost per vertex in ID order, using −1 where no cycle exists.",
    constraints: "1 ≤ n ≤ 150, 0 ≤ m ≤ 22,500, and 0 ≤ cost ≤ 1,000,000,000.",
    input: "3 4\n1 2 4\n2 1 6\n2 3 1\n3 1 2\n",
    output: "7 7 7\n",
    hints: ["Find all-pairs shortest distances.", "Require one original outgoing edge before using a shortest return path.", "Use a 64-bit cost and represent unreachable distances separately."],
  },
  code: {
    c: `#include <stdio.h>

enum { LIMIT = 150 };
static const long long INF = 1LL << 60;
static long long edge[LIMIT][LIMIT], dist[LIMIT][LIMIT];

int main(void) {
    int n, m;
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            edge[i][j] = INF;
            dist[i][j] = i == j ? 0 : INF;
        }
    for (int k = 0; k < m; k++) {
        int u, v, weight;
        scanf("%d%d%d", &u, &v, &weight);
        u--;
        v--;
        if (weight < edge[u][v]) edge[u][v] = weight;
        if (weight < dist[u][v]) dist[u][v] = weight;
    }
    for (int k = 0; k < n; k++)
        for (int u = 0; u < n; u++)
            for (int v = 0; v < n; v++) {
                long long cost = dist[u][k] + dist[k][v];
                if (cost < dist[u][v]) dist[u][v] = cost;
            }
    for (int u = 0; u < n; u++) {
        long long best = INF;
        for (int v = 0; v < n; v++) {
            long long cost = edge[u][v] + dist[v][u];
            if (cost < best) best = cost;
        }
        printf("%lld%c", best == INF ? -1 : best, u + 1 == n ? '\\n' : ' ');
    }
    return 0;
}`,
    python: `import sys

INF = 1 << 60
tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(tokens), next(tokens)
edge = [[INF] * n for _ in range(n)]
for _ in range(m):
    u, v, weight = next(tokens) - 1, next(tokens) - 1, next(tokens)
    edge[u][v] = min(edge[u][v], weight)
dist = [row.copy() for row in edge]
for u in range(n):
    dist[u][u] = 0
for k, via in enumerate(dist):
    for row in dist:
        start = row[k]
        if start == INF:
            continue
        for v, finish in enumerate(via):
            cost = start + finish
            if cost < row[v]:
                row[v] = cost
answer = []
for u in range(n):
    best = min(INF, min(edge[u][v] + dist[v][u] for v in range(n)))
    answer.append(-1 if best == INF else best)
print(*answer)`,
    java: `import java.io.BufferedInputStream;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        final long inf = 1L << 60;
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        int n = in.nextInt(), m = in.nextInt();
        long[][] edge = new long[n][n], dist = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                edge[i][j] = inf;
                dist[i][j] = i == j ? 0 : inf;
            }
        for (int k = 0; k < m; k++) {
            int u = in.nextInt() - 1, v = in.nextInt() - 1, weight = in.nextInt();
            edge[u][v] = Math.min(edge[u][v], weight);
            dist[u][v] = Math.min(dist[u][v], weight);
        }
        for (int k = 0; k < n; k++)
            for (int u = 0; u < n; u++)
                for (int v = 0; v < n; v++)
                    dist[u][v] = Math.min(dist[u][v], dist[u][k] + dist[k][v]);
        StringBuilder output = new StringBuilder();
        for (int u = 0; u < n; u++) {
            long best = inf;
            for (int v = 0; v < n; v++) best = Math.min(best, edge[u][v] + dist[v][u]);
            if (u > 0) output.append(' ');
            output.append(best == inf ? -1 : best);
        }
        System.out.println(output);
    }
}`,
  },
}]);
