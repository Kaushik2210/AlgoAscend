import { defineTopics } from "./define.ts";

export const allStations = defineTopics([{
  id:"visit-every-station",stage:14,minutes:30,
  title:"Coding mock: Visit every station",
  objective:"Find a shortest walk that visits every station by pairing each location with a bit mask of past visits.",
  prerequisites:"Breadth-first search, bit masks and undirected adjacency lists.",
  analogy:"Each visit earns a stamp in a passport. A transfer station can be worth visiting again when the passport contains more stamps.",
  explanation:"A state consists of your current vertex and the set of stations already visited. Start at vertex 0 with only bit 0 set. Crossing one edge to v sets bit v and costs one move. Use BFS over these pairs and mark each pair when it enters the queue. Stop at the first state with all bits set. The diagram follows one winning walk through the search.",
  invariant:"Two histories with the same vertex and mask have exactly the same possible continuations. BFS reaches each such state using the fewest crossings. Therefore the first full mask removed from the queue has the minimum cost among all possible final stations.",
  pseudocode:"queue (0, mask 1) with distance 0\nwhile queue is not empty:\n  remove (u, mask)\n  if mask contains all stations: return distance\n  for v adjacent to u:\n    next = mask OR (1 shifted left by v)\n    enqueue unseen (v, next) at distance + 1\nreturn −1",
  time:"O((n + m) × 2ⁿ) for BFS with at most 2ⁿ masks per station",
  space:"O(n × 2ⁿ + m) for the queue, visited distances and adjacency lists",
  trace:[
    ["Start · 0001 at 0","Bit 0 is the rightmost bit. The graph puts a visited flag beneath each station. Collect the first stamp without crossing a track."],
    ["One crossing · 0011 at 1","From 0 there is only one choice. Station 1 connects both remaining leaves. BFS explores both orders. Follow the one that visits 2 first."],
    ["Two crossings · 0111 at 2","Three stations have stamps. The only missing one is 3. There is no direct track from 2 to 3."],
    ["Three crossings · 0111 at 1","Travel back to station 1. The location is familiar, but the mask now contains station 2. The earlier state at 1 held just 0011."],
    ["Four crossings · 1111 at 3","The walk 0 → 1 → 2 → 1 → 3 finishes here. Every walk must reach both leaves, so one return through the hub is unavoidable."],
  ],
  misconception:"Marking each vertex just once blocks valid return visits. The visited test belongs to a vertex and a mask together.",
  debug:"Start at the center of a star with three leaves. The shortest route visits each leaf and makes two returns, for five steps.",
  fill:"Which bit operation adds the next station while keeping previous visits unchanged?",
  edgeCases:["One station needs no crossings.","Disconnected stations make the goal impossible.","No return to the starting point is required."],
  revision:"Draw two states at the same transfer station with different masks and compare their remaining work.",
  further:"Allow any starting station by putting every single-station state into the initial queue at distance zero.",
  quiz:{question:"At the same location, when can a later arrival be skipped with certainty?",answers:["When the mask has the same number of bits set","When the exact mask was reached earlier","Whenever the location is familiar"],correct:1,feedback:"The identical state has the same onward possibilities, and the earlier arrival already has the better distance."},
  practice:{
    title:"Stamp every station",
    description:"Start at station 0 in an undirected network. Visit all stations at least once and finish anywhere. Repeated stations and repeated tracks are allowed. Minimize the total number of edge crossings.",
    format:"Read n m followed by m undirected pairs u v. Print the minimum crossings or −1 if impossible.",
    constraints:"1 ≤ n ≤ 11, 0 ≤ m ≤ 55 and 0 ≤ u,v < n. The graph has no loops or parallel tracks.",
    input:"4 3\n0 1\n1 2\n1 3\n",output:"4\n",
    hints:["A visit to the same station with a different set of stamps can be useful.","Maintain a distance for each pair of station and visited mask. A full mask can finish anywhere."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define LIMIT (11 * (1 << 11))
static int q[LIMIT], dist[LIMIT], adj[11][11], degree[11];
int main(void) {
    int n, m;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        adj[u][degree[u]++] = v;
        adj[v][degree[v]++] = u;
    }
    int full = (1 << n) - 1, head = 0, tail = 0;
    for (int i = 0; i < n * (1 << n); i++) dist[i] = -1;
    /* Pack (station, mask) as mask * n + station. */
    q[tail++] = n;
    dist[n] = 0;
    while (head < tail) {
        int state = q[head++], u = state % n, mask = state / n;
        if (mask == full) { printf("%d\n", dist[state]); return 0; }
        for (int i = 0; i < degree[u]; i++) {
            int v = adj[u][i], next = (mask | (1 << v)) * n + v;
            if (dist[next] != -1) continue;
            dist[next] = dist[state] + 1;
            q[tail++] = next;
        }
    }
    puts("-1");
    return 0;
}`,
    python:String.raw`import sys
from collections import deque

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
g = [[] for _ in range(n)]
for _ in range(m):
    u, v = next(data), next(data)
    g[u].append(v)
    g[v].append(u)
full = (1 << n) - 1
q = deque([(0, 1)])
dist = {(0, 1): 0}
while q:
    u, mask = q.popleft()
    if mask == full:
        print(dist[u, mask])
        break
    for v in g[u]:
        state = (v, mask | (1 << v))
        if state not in dist:
            dist[state] = dist[u, mask] + 1
            q.append(state)
else:
    print(-1)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            g.get(u).add(v);
            g.get(v).add(u);
        }
        int full = (1 << n) - 1;
        int[][] dist = new int[n][1 << n];
        for (int[] row : dist) Arrays.fill(row, -1);
        Queue<int[]> q = new ArrayDeque<>();
        q.add(new int[]{0, 1});
        dist[0][1] = 0;
        while (!q.isEmpty()) {
            int[] state = q.remove();
            int u = state[0], mask = state[1];
            if (mask == full) { System.out.println(dist[u][mask]); return; }
            for (int v : g.get(u)) {
                int next = mask | (1 << v);
                if (dist[v][next] != -1) continue;
                dist[v][next] = dist[u][mask] + 1;
                q.add(new int[]{v, next});
            }
        }
        System.out.println(-1);
    }
}`,
  },
}]);
