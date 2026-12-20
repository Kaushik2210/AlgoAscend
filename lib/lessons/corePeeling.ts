import { defineTopics } from "./define.ts";

export const corePeeling = defineTopics([{
  id:"k-core-peeling",stage:6,minutes:19,
  title:"Peel a graph down to its k-core",
  objective:"Find the largest group in which everyone keeps at least k neighbors inside the group.",
  prerequisites:"Undirected adjacency lists, degrees and queues.",
  analogy:"A club member stays only if k friends stay too. One resignation can trigger another even when that second person qualified yesterday.",
  explanation:"Count all neighbors. Queue every vertex below k. Removing a vertex costs each neighbor one link. Enqueue a neighbor exactly when it drops from k to k−1. Count the vertices never queued. Pin vertex 3 to watch a removal propagate.",
  invariant:"No valid group can contain a vertex with fewer than k remaining neighbors. Each removal preserves every possible valid group. When the queue drains, the remaining set itself meets the requirement and contains every valid group, making it the unique largest one.",
  pseudocode:"degree = initial neighbor counts\nqueue every v with degree[v] < k\nwhile queue is nonempty:\n  pop u\n  for v adjacent to u:\n    decrease degree[v]\n    if degree[v] == k−1: enqueue v\nreturn n minus number removed",
  time:"O(n + m) because each vertex enters once and each edge is scanned at most twice",
  space:"O(n + m) for adjacency lists, degrees and the queue",
  trace:[
    ["Threshold 2 · queue [4]","Vertices 0, 1 and 2 form a triangle. A chain from 2 through 3 to 4 ends at the only vertex with fewer than two neighbors."],
    ["Remove 4 · queue [3]","Delete edge 3–4. Vertex 3 once had two neighbors and now has only one. It must leave too. Dashed edges have already been removed."],
    ["Remove 3 · queue empty","Deleting 2–3 lowers the degree of 2 from three to two. Equality is enough to stay. Check both of its remaining links."],
    ["Three survivors · 0, 1, 2","Each triangle vertex has exactly two surviving neighbors. Raising the threshold to three would eventually empty the entire graph."],
  ],
  misconception:"Filtering once keeps vertex 3 even though it loses the friend it relied on.",
  debug:"Enqueue a vertex only when it crosses the threshold. Further decrements of a queued or removed vertex then have no effect.",
  fill:"Why does a vertex with exactly k neighbors stay out of the initial queue?",
  edgeCases:["At k = 0 even isolated vertices survive.","Separate components can both contribute.","A tree has an empty 2-core."],
  revision:"Run the example at k = 3 and explain why vertex 2 eventually leaves.",
  further:"Record a removal round for each vertex by processing the queue one layer at a time.",
  quiz:{question:"What survives in a cycle of five vertices at k = 2?",answers:["Nothing","All five","Only two"],correct:1,feedback:"Every vertex already has two neighbors, so the queue starts empty."},
  practice:{
    title:"Keep the club together",
    description:"Find the maximum size of a vertex subset in which each vertex has at least k distinct neighbors inside the subset. The subset may span multiple components.",
    format:"Read n m k and then m undirected edges u v. Print the largest size, or 0 if no vertex can stay.",
    constraints:"1 ≤ n ≤ 500, 0 ≤ m ≤ 2000, 0 ≤ k ≤ n. Vertices are numbered 0 to n−1. No loops or repeated edges.",
    input:"5 5 2\n0 1\n1 2\n2 0\n2 3\n3 4\n",output:"3\n",
    hints:["Start with everyone who already fails the rule.","A neighbor newly fails exactly when its updated degree becomes k−1."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[500], to[4000], nextEdge[4000], degree[500], q[500];
static void add(int u, int v, int e) {
    to[e] = v;
    nextEdge[e] = head[u];
    head[u] = e;
    degree[u]++;
}
int main(void) {
    int n, m, k, front = 0, back = 0;
    if (scanf("%d%d%d", &n, &m, &k) != 3) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        add(u, v, 2*i);
        add(v, u, 2*i+1);
    }
    for (int i = 0; i < n; i++)
        if (degree[i] < k) q[back++] = i;
    while (front < back) {
        int u = q[front++];
        for (int e = head[u]; e != -1; e = nextEdge[e]) {
            int v = to[e];
            if (--degree[v] == k-1) q[back++] = v;
        }
    }
    printf("%d\n", n-back);
    return 0;
}`,
    python:String.raw`from collections import deque
import sys

data = iter(map(int, sys.stdin.read().split()))
n, m, k = next(data), next(data), next(data)
adj = [[] for _ in range(n)]
for _ in range(m):
    u, v = next(data), next(data)
    adj[u].append(v)
    adj[v].append(u)
degree = list(map(len, adj))
q = deque(i for i in range(n) if degree[i] < k)
left = n
while q:
    u = q.popleft()
    left -= 1
    for v in adj[u]:
        degree[v] -= 1
        if degree[v] == k-1:
            q.append(v)
print(left)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            adj.get(u).add(v);
            adj.get(v).add(u);
        }
        int[] degree = new int[n];
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            degree[i] = adj.get(i).size();
            if (degree[i] < k) q.add(i);
        }
        int left = n;
        while (!q.isEmpty()) {
            int u = q.remove();
            left--;
            for (int v : adj.get(u))
                if (--degree[v] == k-1) q.add(v);
        }
        System.out.println(left);
    }
}`,
  },
}]);
