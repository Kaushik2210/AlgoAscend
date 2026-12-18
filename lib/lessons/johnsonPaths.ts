import { defineTopics } from "./define.ts";

export const johnsonPaths = defineTopics([{
  id:"johnson-reweighting",stage:6,minutes:23,
  title:"Johnson’s algorithm for negative edges",
  objective:"Make every edge nonnegative while preserving the shortest routes between all pairs.",
  prerequisites:"Bellman–Ford, Dijkstra’s algorithm and directed graphs.",
  analogy:"Think of a station deposit paid when leaving and refunded when arriving. Every intermediate station cancels its own deposit.",
  explanation:"Imagine a new source with free edges to all vertices. Initialize all potentials h to zero to simulate it. Run Bellman–Ford on the original edges. An improvement on pass n signals a negative cycle. Otherwise replace each cost by w + h[u] − h[v]. Run Dijkstra from every vertex on these nonnegative weights. Convert each finite distance back by subtracting the source potential and adding the target potential.",
  invariant:"At convergence h[v] ≤ h[u] + w, so the reduced edge weight is nonnegative. Along a path from s to t, all internal potentials cancel. Every route between these endpoints gains h[s] − h[t], preserving both ordering and ties.",
  pseudocode:"initialize all h to 0\nrelax edges for up to n passes\nif pass n changes h, report a negative cycle\nreplace each w by w + h[u] − h[v]\nfor each source s, run Dijkstra\nrestore finite costs as d[s][t] − h[s] + h[t]",
  time:"O(nm + n³ + q) with dense Dijkstra scans",
  space:"O(n² + m) for distances, reduced weights and input edges",
  trace:[
    ["Initial potentials [0, 0, 0, 0]","The virtual source reaches every vertex. The negative edge 1 → 2 breaks the usual guarantee of Dijkstra’s algorithm."],
    ["Stable potentials [0, 0, −3, −1]","Relaxing 1 → 2 lowers h[2] to −3. Edge 2 → 3 then lowers h[3] to −1. The next pass changes nothing."],
    ["Reduced weights [4, 8, 0, 7, 0]","Inspect vertex 1. Its edge to 2 now costs −3 + 0 − (−3) = 0. All five weights are nonnegative."],
    ["Reduced distance from 0 to 3 is 4","The route 0 → 1 → 2 → 3 costs 4 + 0 + 0. Going straight to 2 first would cost 8."],
    ["Original distance 4 − 0 + (−1) = 3","The original labels return. Adding 4 − 3 + 2 confirms the answer. The other queries return −1, X and 0."],
  ],
  misconception:"Adding a fixed amount to every edge favors paths with fewer edges. Potential differences cancel at each intermediate vertex.",
  debug:"Try a negative cycle disconnected from vertex 0. Initializing every potential to zero must still detect it.",
  fill:"Why must we leave unreachable distances unchanged when undoing the potential correction?",
  edgeCases:["A negative cycle anywhere invalidates all queries.","A valid cost may be −1, so X denotes unreachable.","Keep the cheapest parallel edge."],
  revision:"Write the potential terms along a three-edge path and cancel the internal pairs.",
  further:"Use adjacency lists and a priority queue to speed up Dijkstra on sparse graphs.",
  quiz:{question:"What does each path from s to t gain after reweighting?",answers:["h[s] − h[t]","h[t] − h[s]","One per edge"],correct:0,feedback:"Only the first deposit and the final refund survive cancellation."},
  practice:{
    title:"Answer signed route queries",
    description:"Answer shortest walk queries on a directed graph with signed integer costs. If any negative cycle exists anywhere, print only NEGATIVE CYCLE.",
    format:"Read n m q, then m triples u v w, then q pairs s t. With no negative cycle print one cost per line. Print X for an unreachable target. The empty walk costs zero.",
    constraints:"1 ≤ n ≤ 70, 0 ≤ m ≤ 250, 1 ≤ q ≤ 100, 0 ≤ u, v, s, t < n and −100 ≤ w ≤ 100. Loops and parallel edges are allowed.",
    input:"4 5 4\n0 1 4\n0 2 5\n1 2 -3\n1 3 6\n2 3 2\n0 3\n1 3\n3 0\n2 2\n",output:"3\n-1\nX\n0\n",
    hints:["A free virtual source reaches every component.","Use w + h[u] − h[v] before running Dijkstra and undo the endpoint adjustment afterward."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000000

static int cost[70][70], dist[70][70];

int main(void) {
    int n, m, q, a[250], b[250], w[250], h[70] = {0};
    if (scanf("%d%d%d", &n, &m, &q) != 3) return 1;
    for (int i = 0; i < m; i++)
        if (scanf("%d%d%d", &a[i], &b[i], &w[i]) != 3) return 1;
    for (int pass = 0; pass < n; pass++) {
        int changed = 0;
        for (int i = 0; i < m; i++) {
            if (h[a[i]] + w[i] < h[b[i]]) {
                h[b[i]] = h[a[i]] + w[i];
                changed = 1;
            }
        }
        if (!changed) break;
        if (pass == n - 1) {
            puts("NEGATIVE CYCLE");
            return 0;
        }
    }
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) cost[i][j] = INF;
    for (int i = 0; i < m; i++) {
        int u = a[i], v = b[i], reduced = w[i] + h[u] - h[v];
        if (reduced < cost[u][v]) cost[u][v] = reduced;
    }
    for (int s = 0; s < n; s++) {
        int used[70] = {0}, *d = dist[s];
        for (int i = 0; i < n; i++) d[i] = INF;
        d[s] = 0;
        for (int k = 0; k < n; k++) {
            int u = -1;
            for (int i = 0; i < n; i++)
                if (!used[i] && (u < 0 || d[i] < d[u])) u = i;
            if (u < 0 || d[u] == INF) break;
            used[u] = 1;
            for (int v = 0; v < n; v++)
                if (d[u] + cost[u][v] < d[v]) d[v] = d[u] + cost[u][v];
        }
    }
    while (q--) {
        int s, t;
        if (scanf("%d%d", &s, &t) != 2) return 1;
        if (dist[s][t] == INF) puts("X");
        else printf("%d\n", dist[s][t] - h[s] + h[t]);
    }
    return 0;
}`,
    python:String.raw`import sys
from math import inf

data = iter(map(int, sys.stdin.buffer.read().split()))
n, m, q = next(data), next(data), next(data)
edges = [(next(data), next(data), next(data)) for _ in range(m)]
h = [0] * n
for _ in range(n):
    changed = False
    for u, v, w in edges:
        if h[u] + w < h[v]:
            h[v] = h[u] + w
            changed = True
    if not changed:
        break
else:
    print("NEGATIVE CYCLE")
    sys.exit()

cost = [[inf] * n for _ in range(n)]
for u, v, w in edges:
    cost[u][v] = min(cost[u][v], w + h[u] - h[v])
dist = [[inf] * n for _ in range(n)]
for s, d in enumerate(dist):
    d[s] = 0
    left = set(range(n))
    while left:
        u = min(left, key=d.__getitem__)
        if d[u] == inf:
            break
        left.remove(u)
        for v in left:
            d[v] = min(d[v], d[u] + cost[u][v])

for _ in range(q):
    s, t = next(data), next(data)
    print("X" if dist[s][t] == inf else dist[s][t] - h[s] + h[t])`,
    java:String.raw`import java.util.*;

public class Main {
    static final int INF = 1000000000;

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] edges = new int[m][3];
        for (int[] e : edges)
            for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        int[] h = new int[n];
        for (int pass = 0; pass < n; pass++) {
            boolean changed = false;
            for (int[] e : edges) {
                int u = e[0], v = e[1], w = e[2];
                if (h[u] + w < h[v]) {
                    h[v] = h[u] + w;
                    changed = true;
                }
            }
            if (!changed) break;
            if (pass == n - 1) {
                System.out.println("NEGATIVE CYCLE");
                return;
            }
        }
        int[][] cost = new int[n][n], dist = new int[n][n];
        for (int[] row : cost) Arrays.fill(row, INF);
        for (int[] e : edges) {
            int u = e[0], v = e[1];
            cost[u][v] = Math.min(cost[u][v], e[2] + h[u] - h[v]);
        }
        for (int s = 0; s < n; s++) {
            int[] d = dist[s];
            Arrays.fill(d, INF);
            d[s] = 0;
            boolean[] used = new boolean[n];
            for (int k = 0; k < n; k++) {
                int u = -1;
                for (int i = 0; i < n; i++)
                    if (!used[i] && (u < 0 || d[i] < d[u])) u = i;
                if (u < 0 || d[u] == INF) break;
                used[u] = true;
                for (int v = 0; v < n; v++)
                    d[v] = Math.min(d[v], d[u] + cost[u][v]);
            }
        }
        while (q-- > 0) {
            int s = in.nextInt(), t = in.nextInt();
            if (dist[s][t] == INF) System.out.println("X");
            else System.out.println(dist[s][t] - h[s] + h[t]);
        }
    }
}`,
  },
}]);
