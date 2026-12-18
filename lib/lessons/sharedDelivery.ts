import { defineTopics } from "./define.ts";

export const sharedDelivery = defineTopics([{
  id:"shared-delivery-route",stage:14,minutes:30,
  title:"Coding mock: Shared delivery route",
  objective:"Find the cheapest meeting point for two directed routes that share the final trip to a destination.",
  prerequisites:"Shortest paths with positive weights and reversing graph edges.",
  analogy:"Two couriers bring parcels to a meeting point and load both into one van. They pay for two approaches and one final drive.",
  explanation:"Compute the shortest distance from depot 0 and from depot 1 to each possible meeting point v. Reverse every road and run a third search from the destination. Its label at v gives the forward cost from v to the destination. Add the three finite costs for each v and take the minimum.",
  invariant:"Once the meeting point is fixed, each of the three legs can use its own shortest route. Any feasible plan costs at least the sum of those distances and those paths attain that sum. Every plan has a meeting point, including the option to meet at the destination.",
  pseudocode:"a = Dijkstra(roads, 0)\nb = Dijkstra(roads, 1)\ntail = Dijkstra(reversed roads, n−1)\nfor each possible meeting point v:\n  if all three distances are finite:\n    minimize a[v] + b[v] + tail[v]\nreturn minimum or −1",
  time:"O(n² + m) with three dense Dijkstra scans",
  space:"O(n²) for the forward and reversed road matrices",
  trace:[
    ["From 0 · costs [0, ∞, 3, 6]","Deliver both parcels to 3. From 0 the direct road costs 6. Passing through 2 would cost 3 + 4 = 7 for a single parcel."],
    ["From 1 · costs [∞, 0, 2, 6]","Reaching 2 costs 2. Continuing to 3 costs another 4. This beats the direct price of 7. Meeting only at 3 costs the two couriers 6 + 6."],
    ["From 3 on reversed roads · [6, 6, 4, 0]","Inspect vertex 2. The reversed arrow 3 → 2 costs 4, which tells us the forward price of taking both parcels from 2 to 3."],
    ["Meet at 2 · minimum 9","Return the arrows to their original directions. Pay 3 from the first depot and 2 from the second. Pay 4 once for the shared van. This saves 3 compared with meeting at 3."],
  ],
  misconception:"Searching from the destination on the original graph finds outgoing routes, which may go in the wrong direction.",
  debug:"Use only edges 0 → 2 and 1 → 2 in a three-vertex graph. Meeting at 2 must work even though no road leaves 2.",
  fill:"What does a distance from the target in the reversed graph mean on the original map?",
  edgeCases:["Either depot can be the meeting point.","Meeting at the destination costs zero for the last leg.","A shared point is useless if it cannot reach the destination."],
  revision:"Name the endpoints and direction of the three distances before writing the loop over meeting points.",
  further:"Use adjacency lists and three heap searches for a much larger sparse road network.",
  quiz:{question:"The two approaches cost 5 and 2. The shared leg costs 6. What does this plan cost?",answers:["19","13","11"],correct:1,feedback:"The final van is paid once. Add 5 + 2 + 6 to get 13."},
  practice:{
    title:"Consolidate two deliveries",
    description:"Two parcels start at vertices 0 and 1. Choose any vertex where they meet and then travel together to n−1. Before meeting, pay each parcel’s road costs separately. After meeting, pay once per road. Waiting is free and the meeting point may be a depot or the destination.",
    format:"Read n m and then m directed roads u v cost. Print the minimum total price or −1 if impossible.",
    constraints:"3 ≤ n ≤ 100, 0 ≤ m ≤ 500, 0 ≤ u,v < n and 1 ≤ cost ≤ 10000. Parallel roads are allowed.",
    input:"4 5\n0 2 3\n1 2 2\n2 3 4\n0 3 6\n1 3 7\n",output:"9\n",
    hints:["Try fixing the meeting point temporarily.","Two searches give the approach costs. One more search with reversed roads gives all possible final costs."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000000
static int road[100][100], rev[100][100];
static void shortest(int g[][100], int n, int start, int d[]) {
    int done[100] = {0};
    for (int i = 0; i < n; i++) d[i] = INF;
    d[start] = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && (u < 0 || d[i] < d[u])) u = i;
        if (u < 0 || d[u] == INF) break;
        done[u] = 1;
        for (int v = 0; v < n; v++)
            if (g[u][v] && d[u] + g[u][v] < d[v]) d[v] = d[u] + g[u][v];
    }
}
int main(void) {
    int n, m, a[100], b[100], tail[100], best = INF;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < m; i++) {
        int u, v, w;
        if (scanf("%d%d%d", &u, &v, &w) != 3) return 1;
        if (!road[u][v] || w < road[u][v]) road[u][v] = rev[v][u] = w;
    }
    shortest(road, n, 0, a);
    shortest(road, n, 1, b);
    shortest(rev, n, n-1, tail);
    for (int i = 0; i < n; i++) {
        if (a[i] == INF || b[i] == INF || tail[i] == INF) continue;
        int cost = a[i] + b[i] + tail[i];
        if (cost < best) best = cost;
    }
    printf("%d\n", best == INF ? -1 : best);
    return 0;
}`,
    python:String.raw`import sys
from math import inf

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
road = [[inf] * n for _ in range(n)]
for _ in range(m):
    u, v, w = next(data), next(data), next(data)
    road[u][v] = min(road[u][v], w)

def shortest(graph, start):
    d = [inf] * n
    d[start] = 0
    left = set(range(n))
    while left:
        u = min(left, key=d.__getitem__)
        if d[u] == inf:
            break
        left.remove(u)
        for v in left:
            d[v] = min(d[v], d[u] + graph[u][v])
    return d

a, b = shortest(road, 0), shortest(road, 1)
tail = shortest(list(zip(*road)), n - 1)
best = min(a[i] + b[i] + tail[i] for i in range(n))
print(-1 if best == inf else best)`,
    java:String.raw`import java.util.*;

public class Main {
    static final int INF = 1000000000;
    static int[] shortest(int[][] g, int start) {
        int n = g.length;
        int[] d = new int[n];
        boolean[] done = new boolean[n];
        Arrays.fill(d, INF);
        d[start] = 0;
        for (int step = 0; step < n; step++) {
            int u = -1;
            for (int i = 0; i < n; i++)
                if (!done[i] && (u < 0 || d[i] < d[u])) u = i;
            if (u < 0 || d[u] == INF) break;
            done[u] = true;
            for (int v = 0; v < n; v++)
                if (g[u][v] > 0) d[v] = Math.min(d[v], d[u] + g[u][v]);
        }
        return d;
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[][] road = new int[n][n], rev = new int[n][n];
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt(), w = in.nextInt();
            if (road[u][v] == 0 || w < road[u][v]) road[u][v] = rev[v][u] = w;
        }
        int[] a = shortest(road, 0), b = shortest(road, 1), tail = shortest(rev, n-1);
        int best = INF;
        for (int i = 0; i < n; i++)
            if (a[i] < INF && b[i] < INF && tail[i] < INF)
                best = Math.min(best, a[i] + b[i] + tail[i]);
        System.out.println(best == INF ? -1 : best);
    }
}`,
  },
}]);
