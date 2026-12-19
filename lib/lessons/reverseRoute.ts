import { defineTopics } from "./define.ts";

export const reverseRoute = defineTopics([{
  id:"reverse-road-route",stage:14,minutes:30,
  title:"Coding mock: Minimum road reversals",
  objective:"Model optional direction changes as edge weights and minimize the number of roads flipped to reach a destination.",
  prerequisites:"Directed graphs, relaxation and Dijkstra’s algorithm.",
  analogy:"Each road sign offers two prices. Following it is free. Paying once lets the crew turn that sign around.",
  explanation:"For every road u → v add an arc of cost 0 from u to v and one of cost 1 from v to u. Keep the cheaper price when directions overlap. Find a minimum-cost path from 0 to n−1. A dense Dijkstra scan works for these bounds because all costs are nonnegative.",
  invariant:"Any successful set of flips permits a simple route whose paid arcs cost no more than the flips. Conversely, a cheapest route can be made simple by deleting cycles of nonnegative cost. Reversing the roads on its paid arcs realizes that route without ever needing the same road in two directions.",
  pseudocode:"for each road u → v:\n  cost[u][v] = 0\n  cost[v][u] = min(cost[v][u], 1)\ndist[0] = 0, others = infinity\nrepeat while a reachable vertex is unsettled:\n  settle u with minimum distance\n  relax each arc from u using its price\nreturn dist[n−1] or −1",
  time:"O(n² + m) for initializing the matrix and scanning each settled vertex",
  space:"O(n²) for the directed price matrix",
  trace:[
    ["Build both directions · start at 0","The original roads are 0 → 1, 3 → 1, 2 → 0 and 3 → 2. Each zero labels an original direction. The parallel arrow going back costs one flip."],
    ["Settle 0 · [0, 0, 1, ∞]","Take the original direction to 1 for free. Reaching 2 would mean changing the road 2 → 0. Vertex 1 has the smaller tentative cost."],
    ["Settle 1 · [0, 0, 1, 1]","Turn 3 → 1 around to continue to 3. That gives a route to the destination with just one change."],
    ["Check 2 · answer 1","Going through 2 needs two reversed roads. Keep the route 0 → 1 → 3 and reverse only the second road."],
  ],
  misconception:"The route with the fewest roads can require more flips than a longer route that follows the signs.",
  debug:"Add both 0 → 1 and 1 → 0. The price must be zero in both directions regardless of input order.",
  fill:"Why is a zero-cost route possible even when the start and destination are different?",
  edgeCases:["An isolated destination may be impossible to reach.","The start can equal the destination.","A road in each direction gives two free choices."],
  revision:"Sketch a graph where one backward shortcut competes with three forward roads.",
  further:"Use a deque for 0–1 BFS and compare its work with the dense scan on sparse maps.",
  quiz:{question:"A direct road costs one flip. A three-road alternative costs zero on every edge. Which wins?",answers:["The direct road","The three-road route","They tie"],correct:1,feedback:"The objective counts changed directions. All three roads in the alternative already point the right way."},
  practice:{
    title:"Turn the fewest signs",
    description:"Reverse any subset of one-way roads so a directed path exists from 0 to n−1. Each selected road changes direction and costs one. Find the minimum number of changes.",
    format:"Read n m and then m directed pairs u v. Print the minimum reversals or −1 if impossible.",
    constraints:"1 ≤ n ≤ 150, 0 ≤ m ≤ 500, 0 ≤ u,v < n and u ≠ v. Opposite directions may both exist.",
    input:"4 4\n0 1\n3 1\n2 0\n3 2\n",output:"1\n",
    hints:["Treat traveling with the original arrow as free.","For the other direction offer a price of 1, keeping any cheaper existing direction."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000
static int cost[150][150];
int main(void) {
    int n, m, d[150], done[150] = {0};
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; i++) {
        d[i] = INF;
        for (int j = 0; j < n; j++) cost[i][j] = INF;
    }
    for (int e = 0; e < m; e++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        cost[u][v] = 0;
        if (cost[v][u] > 1) cost[v][u] = 1;
    }
    d[0] = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && (u < 0 || d[i] < d[u])) u = i;
        if (u < 0 || d[u] == INF) break;
        done[u] = 1;
        for (int v = 0; v < n; v++)
            if (d[u] + cost[u][v] < d[v]) d[v] = d[u] + cost[u][v];
    }
    printf("%d\n", d[n-1] == INF ? -1 : d[n-1]);
    return 0;
}`,
    python:String.raw`import sys
from math import inf

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
cost = [[inf] * n for _ in range(n)]
for _ in range(m):
    u, v = next(data), next(data)
    cost[u][v] = 0
    cost[v][u] = min(cost[v][u], 1)
d = [0] + [inf] * (n - 1)
left = set(range(n))
while left:
    u = min(left, key=d.__getitem__)
    if d[u] == inf:
        break
    left.remove(u)
    for v in left:
        d[v] = min(d[v], d[u] + cost[u][v])
print(-1 if d[-1] == inf else d[-1])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), inf = 1000000;
        int[][] cost = new int[n][n];
        for (int[] row : cost) Arrays.fill(row, inf);
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            cost[u][v] = 0;
            cost[v][u] = Math.min(cost[v][u], 1);
        }
        int[] d = new int[n];
        Arrays.fill(d, inf);
        boolean[] done = new boolean[n];
        d[0] = 0;
        for (int step = 0; step < n; step++) {
            int u = -1;
            for (int i = 0; i < n; i++)
                if (!done[i] && (u < 0 || d[i] < d[u])) u = i;
            if (u < 0 || d[u] == inf) break;
            done[u] = true;
            for (int v = 0; v < n; v++)
                d[v] = Math.min(d[v], d[u] + cost[u][v]);
        }
        System.out.println(d[n-1] == inf ? -1 : d[n-1]);
    }
}`,
  },
}]);
