import { defineTopics } from "./define.ts";

export const safeCrossing = defineTopics([{
  id:"safest-crossing",stage:14,minutes:30,
  title:"Coding mock: Safest crossing",
  objective:"Combine multi-source BFS with a widest-path search to maximize the distance from hazards throughout a journey.",
  prerequisites:"Breadth-first search, greedy graph search and bottleneck paths.",
  analogy:"A rescue team rates a route by its closest brush with danger. A long safe stretch cannot compensate for a single exposed crossing.",
  explanation:"First queue every hazard at distance zero and run BFS to find each town’s clearance. Now best[v] is the largest minimum clearance seen on a route from 0 to v. Start with the clearance of 0. Settle the unsettled town with the largest best value, then offer each neighbor the smaller of that value and the neighbor’s clearance.",
  invariant:"BFS discovers each town at its minimum distance to any hazard. In the second pass, extending a route can only lower its minimum. If a better route to the next chosen town existed, the first unsettled town on it would already have received a larger offer from its settled predecessor. That contradicts the choice of maximum.",
  pseudocode:"clear = BFS from all hazards\nbest[0] = clear[0], other scores = −1\nrepeat n times:\n  choose unsettled u with largest best[u]\n  mark u settled\n  for each neighbor v:\n    offer = min(best[u], clear[v])\n    best[v] = max(best[v], offer)\nreturn best[n−1]",
  time:"O(n² + m) with matrix scans for BFS and maximum selection",
  space:"O(n²) for the adjacency matrix and linear search arrays",
  trace:[
    ["Hazard at 3 · clearance 0","Distances count roads to the closest hazard. Start at 3. Town 1 is one road away, even though it lies on a short route to the destination."],
    ["Clearance · 2, 1, 3, 0, 2","BFS reaches 0 and 4 through 1 at distance two. The last town reached is 2, three roads from danger. Pin town 2 before switching to route scores."],
    ["From 0 · offers 1 and 2","The diagram now shows route scores. Town 1 limits the upper branch to one. Town 2 has clearance three, but the start caps its route at two."],
    ["Settle 2 · reach 4 with 2","The route 0 → 2 → 4 has clearances 2, 3 and 2. Its minimum is two, already as high as the starting town allows. Both routes take two roads."],
  ],
  misconception:"Maximizing the sum of clearances can hide an unsafe town. The weakest point sets the score.",
  debug:"If town 0 is a hazard the answer must be zero, even when all other towns are far away.",
  fill:"Which operation combines the best score so far with the next town’s clearance?",
  edgeCases:["Hazards can be visited at score zero.","Include both endpoints.","All hazards start in the BFS queue together."],
  revision:"Move the hazard to town 2 and predict which branch becomes safer.",
  further:"Test a proposed score by removing towns below it and checking connectivity. Binary search the largest feasible score.",
  quiz:{question:"A route with score 3 enters a town of clearance 5. What is the new score?",answers:["5","3","8"],correct:1,feedback:"The earlier town of clearance three is still part of the route."},
  practice:{
    title:"Cross the valley",
    description:"A town’s clearance is its shortest distance in roads to any hazard. Travel from town 0 to town n−1 on a connected undirected map. Maximize the minimum clearance among all towns visited, including both endpoints. Visiting a hazard is allowed.",
    format:"Read n m h, then h distinct hazard IDs and m undirected pairs u v. Print the best minimum clearance.",
    constraints:"2 ≤ n ≤ 150, n−1 ≤ m ≤ 1000, 1 ≤ h ≤ n. Town IDs are 0 through n−1. No loops or repeated edges.",
    input:"5 5 1\n3\n0 1\n1 4\n0 2\n2 4\n1 3\n",output:"2\n",
    hints:["Seed a single BFS with every hazard.","Choose the unsettled vertex with the greatest current score. A neighbor can only lower that score."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int edge[150][150], done[150];
int main(void) {
    int n, m, h, q[150], safe[150], best[150];
    if (scanf("%d%d%d", &n, &m, &h) != 3) return 1;
    for (int i = 0; i < n; i++) safe[i] = best[i] = -1;
    for (int i = 0; i < h; i++) {
        if (scanf("%d", &q[i]) != 1) return 1;
        safe[q[i]] = 0;
    }
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        edge[u][v] = edge[v][u] = 1;
    }
    for (int i = 0; i < h; i++) {
        int u = q[i];
        for (int v = 0; v < n; v++) if (edge[u][v] && safe[v] < 0) {
            safe[v] = safe[u]+1;
            q[h++] = v;
        }
    }
    best[0] = safe[0];
    for (int i = 0; i < n; i++) {
        int u = -1;
        for (int v = 0; v < n; v++)
            if (!done[v] && (u < 0 || best[v] > best[u])) u = v;
        done[u] = 1;
        for (int v = 0; v < n; v++) if (edge[u][v]) {
            int offer = best[u] < safe[v] ? best[u] : safe[v];
            if (offer > best[v]) best[v] = offer;
        }
    }
    printf("%d\n", best[n-1]);
    return 0;
}`,
    python:String.raw`from collections import deque
import sys

data = iter(map(int, sys.stdin.read().split()))
n, m, h = next(data), next(data), next(data)
q = deque(next(data) for _ in range(h))
safe = [-1] * n
for v in q:
    safe[v] = 0
edge = [[False] * n for _ in range(n)]
for _ in range(m):
    u, v = next(data), next(data)
    edge[u][v] = edge[v][u] = True
while q:
    u = q.popleft()
    for v in range(n):
        if edge[u][v] and safe[v] < 0:
            safe[v] = safe[u]+1
            q.append(v)
best = [-1] * n
best[0] = safe[0]
todo = set(range(n))
while todo:
    u = max(todo, key=lambda x: best[x])
    todo.remove(u)
    for v in range(n):
        if edge[u][v]:
            best[v] = max(best[v], min(best[u], safe[v]))
print(best[-1])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), h = in.nextInt();
        int[] safe = new int[n], best = new int[n];
        Arrays.fill(safe, -1);
        Arrays.fill(best, -1);
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < h; i++) {
            int v = in.nextInt();
            safe[v] = 0;
            q.add(v);
        }
        boolean[][] edge = new boolean[n][n];
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            edge[u][v] = edge[v][u] = true;
        }
        while (!q.isEmpty()) {
            int u = q.remove();
            for (int v = 0; v < n; v++) if (edge[u][v] && safe[v] < 0) {
                safe[v] = safe[u]+1;
                q.add(v);
            }
        }
        best[0] = safe[0];
        boolean[] done = new boolean[n];
        for (int i = 0; i < n; i++) {
            int u = -1;
            for (int v = 0; v < n; v++)
                if (!done[v] && (u < 0 || best[v] > best[u])) u = v;
            done[u] = true;
            for (int v = 0; v < n; v++) if (edge[u][v])
                best[v] = Math.max(best[v], Math.min(best[u], safe[v]));
        }
        System.out.println(best[n-1]);
    }
}`,
  },
}]);
