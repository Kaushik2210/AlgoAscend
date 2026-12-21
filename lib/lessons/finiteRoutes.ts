import { defineTopics } from "./define.ts";

export const finiteRoutes = defineTopics([{
  id:"finite-route-count",stage:14,minutes:30,
  title:"Coding mock: Finite or infinite routes?",
  objective:"Count directed walks from start to finish and detect precisely the cycles that make the count infinite.",
  prerequisites:"Reachability, graph reversal, topological order and counting DP.",
  analogy:"A sightseeing loop creates endless itineraries only when a traveler can enter the loop and still reach the hotel afterward.",
  explanation:"Mark vertices reachable from 0. Reverse the arrows and mark vertices reachable from the destination. Keep the intersection. Compute indegrees using only links between kept vertices. Run Kahn’s algorithm there, starting with one way at 0 and adding counts along outgoing edges. A stalled queue means an infinite answer. With no relevant vertices the answer is zero.",
  invariant:"Every vertex on a successful walk passes both reachability tests. Conversely, each kept vertex lies on some successful walk. A cycle among them can be repeated arbitrarily often before continuing to the goal. Without a cycle, each incoming edge gives a disjoint set of walks ending with that edge. Topological order finishes every contribution before its destination is processed.",
  pseudocode:"keep = reachable from start AND able to reach goal\ncompute indegrees inside keep\nqueue kept vertices of indegree zero\nways[start] = 1\nwhile queue has work:\n  remove u and send ways[u] along each kept outgoing edge\n  reduce each destination indegree and queue it at zero\nif any kept vertex remains: return INFINITE\nreturn ways[goal] modulo M",
  time:"O(n² + m) using an adjacency matrix of edge counts",
  space:"O(n²) for edge multiplicities and linear traversal arrays",
  trace:[
    ["From 0 · every vertex reachable","The destination is 5. Taking 0 → 3 reaches a loop between 3 and 4. Decide whether a traveler on that loop can still finish."],
    ["From 5 in reverse · keep 0, 1, 2, 5","The reversed search cannot enter 3 or 4. Remove their branch before counting. Their cycle cannot contribute even one successful walk."],
    ["Restore arrows · two arrivals at 2","Send one way straight from 0 to 2 and another via 1. The two prefixes differ even though they meet at the same town. All incoming contributions at 2 are ready."],
    ["Send both to 5 · answer 2","The only final road is 2 → 5. It carries both arrivals. All four retained vertices finish, so the number of walks is finite."],
  ],
  misconception:"Rejecting the whole graph on the first cycle incorrectly discards finite answers when a loop cannot lead to the goal.",
  debug:"Test an edge into a kept vertex from a town unreachable from the start. Including that edge in the indegree can falsely stall the queue.",
  fill:"Why does the reverse search exclude a reachable loop that has no route to the goal?",
  edgeCases:["No successful walk gives zero.","Parallel arrows are distinct choices.","A relevant self-loop produces infinitely many walks."],
  revision:"Add a road from 4 to 2. Explain how to make walks of arbitrarily large length.",
  further:"Use strongly connected components to identify all vertices on relevant cycles.",
  quiz:{question:"A loop can reach the destination but the start cannot reach the loop. How many successful walks use it?",answers:["Infinitely many","One","Zero"],correct:2,feedback:"The first reachability test removes the whole loop. No walk from the start can enter it."},
  practice:{
    title:"Count complete itineraries",
    description:"Count finite walks from vertex 0 ending at vertex n−1. A walk may repeat vertices and edges, including visiting the destination before it ends. Distinct sequences of edge IDs count separately. Print INFINITE if there are infinitely many walks.",
    format:"Read n m and m directed edges u v. Print INFINITE or the number of walks modulo 1000000007.",
    constraints:"2 ≤ n ≤ 150, 0 ≤ m ≤ 1000. IDs run from 0 through n−1. Parallel edges and self-loops are allowed.",
    input:"6 7\n0 1\n1 2\n0 2\n2 5\n0 3\n3 4\n4 3\n",output:"2\n",
    hints:["Intersect forward reachability with reverse reachability from the goal.","Compute indegrees after filtering. If topological processing cannot finish the kept graph, a useful cycle remains."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define MOD 1000000007
static int n, edge[150][150], from[150], to[150], keep[150], degree[150], ways[150];
static void mark(int start, int rev, int seen[]) {
    int q[150], count = 1;
    q[0] = start;
    seen[start] = 1;
    for (int i = 0; i < count; i++) {
        int u = q[i];
        for (int v = 0; v < n; v++) {
            if (!seen[v] && (rev ? edge[v][u] : edge[u][v])) {
                seen[v] = 1;
                q[count++] = v;
            }
        }
    }
}
int main(void) {
    int m, q[150], count = 0, size = 0;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        edge[u][v]++;
    }
    mark(0, 0, from);
    mark(n-1, 1, to);
    for (int u = 0; u < n; u++) {
        keep[u] = from[u] && to[u];
        size += keep[u];
    }
    for (int u = 0; u < n; u++) if (keep[u])
        for (int v = 0; v < n; v++) if (keep[v]) degree[v] += edge[u][v];
    for (int u = 0; u < n; u++)
        if (keep[u] && degree[u] == 0) q[count++] = u;
    ways[0] = 1;
    for (int i = 0; i < count; i++) {
        int u = q[i];
        for (int v = 0; v < n; v++) if (keep[v] && edge[u][v]) {
            ways[v] = (int)((ways[v] + (long long)ways[u]*edge[u][v]) % MOD);
            degree[v] -= edge[u][v];
            if (!degree[v]) q[count++] = v;
        }
    }
    if (count < size) puts("INFINITE");
    else printf("%d\n", ways[n-1]);
    return 0;
}`,
    python:String.raw`import sys

it = iter(map(int, sys.stdin.read().split()))
n, m = next(it), next(it)
edge = [[0] * n for _ in range(n)]
for _ in range(m):
    u, v = next(it), next(it)
    edge[u][v] += 1

def mark(start, reverse):
    seen = {start}
    queue = [start]
    for u in queue:
        for v in range(n):
            count = edge[v][u] if reverse else edge[u][v]
            if count and v not in seen:
                seen.add(v)
                queue.append(v)
    return seen

keep = mark(0, False) & mark(n-1, True)
degree = {v: sum(edge[u][v] for u in keep) for v in keep}
queue = [v for v in keep if degree[v] == 0]
ways = [1] + [0] * (n-1)
for u in queue:
    for v in keep:
        copies = edge[u][v]
        if copies:
            ways[v] = (ways[v] + ways[u]*copies) % 1000000007
            degree[v] -= copies
            if degree[v] == 0:
                queue.append(v)
print('INFINITE' if len(queue) < len(keep) else ways[-1])`,
    java:String.raw`import java.util.*;

public class Main {
    static boolean[] mark(int[][] e, int start, boolean reverse) {
        boolean[] seen = new boolean[e.length];
        Queue<Integer> q = new ArrayDeque<>();
        q.add(start);
        seen[start] = true;
        while (!q.isEmpty()) {
            int u = q.remove();
            for (int v = 0; v < e.length; v++) {
                int copies = reverse ? e[v][u] : e[u][v];
                if (copies > 0 && !seen[v]) {
                    seen[v] = true;
                    q.add(v);
                }
            }
        }
        return seen;
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[][] e = new int[n][n];
        for (int i = 0; i < m; i++) e[in.nextInt()][in.nextInt()]++;
        boolean[] keep = mark(e, 0, false), to = mark(e, n-1, true);
        int[] degree = new int[n], ways = new int[n];
        int remaining = 0;
        for (int u = 0; u < n; u++) {
            keep[u] &= to[u];
            if (keep[u]) remaining++;
        }
        for (int u = 0; u < n; u++) if (keep[u])
            for (int v = 0; v < n; v++) if (keep[v]) degree[v] += e[u][v];
        Queue<Integer> q = new ArrayDeque<>();
        for (int u = 0; u < n; u++)
            if (keep[u] && degree[u] == 0) q.add(u);
        ways[0] = 1;
        while (!q.isEmpty()) {
            int u = q.remove();
            remaining--;
            for (int v = 0; v < n; v++) if (keep[v] && e[u][v] > 0) {
                ways[v] = (int)((ways[v] + (long)ways[u]*e[u][v]) % 1000000007);
                degree[v] -= e[u][v];
                if (degree[v] == 0) q.add(v);
            }
        }
        if (remaining > 0) System.out.println("INFINITE");
        else System.out.println(ways[n-1]);
    }
}`,
  },
}]);
