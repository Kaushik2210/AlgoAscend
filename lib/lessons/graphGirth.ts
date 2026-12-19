import { defineTopics } from "./define.ts";

export const graphGirth = defineTopics([{
  id:"undirected-girth",stage:6,minutes:19,
  title:"Girth and the shortest undirected cycle",
  objective:"Measure the shortest cycle and explain why an arbitrary BFS root can overestimate its length.",
  prerequisites:"Breadth-first search, tree edges and shortest distances in an unweighted graph.",
  analogy:"Walk from home to a loop, around the loop and back home. Your step count includes the approach twice. Starting directly on the loop avoids that extra distance.",
  explanation:"Run BFS from each vertex and record the parent of every discovered vertex. An edge u–v outside the BFS tree closes a walk of length dist[u] + dist[v] + 1. Skip parent edges in both directions. Keep the smallest candidate across every root and every connected component.",
  invariant:"Each non-tree edge forms a simple cycle with the tree path between its endpoints. The candidate may count a shared prefix twice, so it cannot be smaller than the girth. Root a search on a shortest cycle. Some edge of that cycle lies outside the BFS tree. The two remaining arcs from the root to its endpoints bound their distances and sum to the cycle length minus one. That candidate attains the girth.",
  pseudocode:"best = infinity\nfor each root:\n  run BFS to get distances and parents\n  for each reachable edge u–v:\n    skip if either endpoint is the other’s parent\n    best = min(best, dist[u] + dist[v] + 1)\nreturn best or −1 if no candidate",
  time:"O(n × (n + m)) for n searches using adjacency lists",
  space:"O(n + m) for the graph, queue, distances and parents",
  trace:[
    ["Start at 0 · distance to 1 is 1","The edge from 0 reaches a triangle at vertex 1. The parent of 1 is 0. Traversing that same edge back cannot make a cycle."],
    ["From 0 · candidate 5","BFS discovers 2 and 3 through 1. The extra edge 2–3 gives 2 + 2 + 1 = 5. The walk 0 → 1 → 2 → 3 → 1 → 0 uses the approach edge twice."],
    ["Change the root to 1","Reset all distances. The new search reaches 0, 2 and 3 immediately. The extra edge 2–3 still lies outside the tree."],
    ["From 1 · candidate 3","The walk 1 → 2 → 3 → 1 now has no shared approach. Its length is 3. A simple undirected graph cannot have a shorter cycle."],
  ],
  misconception:"The first non-tree edge may close a walk with repeated edges. A single root can also miss an entire disconnected component.",
  debug:"Try a tree. If the answer is 2, the search counted a tree edge on its return trip.",
  fill:"Which two parent comparisons identify a tree edge regardless of the direction in which it is scanned?",
  edgeCases:["An isolated vertex has no cycle.","A disconnected component may contain the shortest cycle.","The input excludes loops and repeated edges."],
  revision:"Trace a four-edge cycle from two different roots and compare its candidates.",
  further:"Track the winning root and edge, then remove the common prefix of the two parent chains to reconstruct the cycle.",
  quiz:{question:"The parent of vertex 4 is 2. How should BFS treat the edge from 4 back to 2?",answers:["Record a cycle of length 2","Skip the tree edge","Restart from 4 immediately"],correct:1,feedback:"A simple cycle must use distinct edges. This is the edge that discovered 4."},
  practice:{
    title:"Shortest loop in the network",
    description:"Find the minimum number of edges in a simple cycle anywhere in an undirected graph. A simple cycle repeats only its starting vertex and uses distinct edges.",
    format:"Read n m and then m undirected pairs u v. Print the shortest cycle length or −1 if the graph is acyclic.",
    constraints:"1 ≤ n ≤ 150, 0 ≤ m ≤ 500 and 0 ≤ u,v < n. No loops or repeated edges.",
    input:"4 4\n0 1\n1 2\n1 3\n2 3\n",output:"3\n",
    hints:["An edge outside a BFS tree closes a walk through the root.","Repeat the search from every vertex so that one root lies on a shortest cycle."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[150], to[1000], nextEdge[1000], count;
static void add(int u, int v) {
    to[count] = v;
    nextEdge[count] = head[u];
    head[u] = count++;
}
int main(void) {
    int n, m, d[150], parent[150], q[150];
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int a, b;
        if (scanf("%d%d", &a, &b) != 2) return 1;
        add(a, b);
        add(b, a);
    }
    int best = n + 1;
    for (int s = 0; s < n; s++) {
        for (int i = 0; i < n; i++) d[i] = parent[i] = -1;
        int front = 0, back = 0;
        d[s] = 0;
        q[back++] = s;
        while (front < back) {
            int u = q[front++];
            for (int e = head[u]; e != -1; e = nextEdge[e]) {
                int v = to[e];
                if (d[v] == -1) {
                    d[v] = d[u] + 1;
                    parent[v] = u;
                    q[back++] = v;
                } else if (parent[u] != v && parent[v] != u) {
                    int length = d[u] + d[v] + 1;
                    if (length < best) best = length;
                }
            }
        }
    }
    printf("%d\n", best > n ? -1 : best);
    return 0;
}`,
    python:String.raw`import sys
from collections import deque

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
g = [[] for _ in range(n)]
for _ in range(m):
    a, b = next(data), next(data)
    g[a].append(b)
    g[b].append(a)
best = n + 1
for s in range(n):
    d, parent = [-1] * n, [-1] * n
    d[s] = 0
    q = deque([s])
    while q:
        u = q.popleft()
        for v in g[u]:
            if d[v] == -1:
                d[v], parent[v] = d[u] + 1, u
                q.append(v)
            elif parent[u] != v and parent[v] != u:
                best = min(best, d[u] + d[v] + 1)
print(-1 if best > n else best)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int a = in.nextInt(), b = in.nextInt();
            g.get(a).add(b);
            g.get(b).add(a);
        }
        int best = n + 1;
        for (int s = 0; s < n; s++) {
            int[] d = new int[n], parent = new int[n];
            Arrays.fill(d, -1);
            Arrays.fill(parent, -1);
            Queue<Integer> q = new ArrayDeque<>();
            d[s] = 0;
            q.add(s);
            while (!q.isEmpty()) {
                int u = q.remove();
                for (int v : g.get(u)) {
                    if (d[v] < 0) {
                        d[v] = d[u] + 1;
                        parent[v] = u;
                        q.add(v);
                    } else if (parent[u] != v && parent[v] != u) {
                        best = Math.min(best, d[u] + d[v] + 1);
                    }
                }
            }
        }
        System.out.println(best > n ? -1 : best);
    }
}`,
  },
}]);
