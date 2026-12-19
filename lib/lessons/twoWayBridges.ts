import { defineTopics } from "./define.ts";

export const twoWayBridges = defineTopics([{
  id:"two-way-bridges",stage:6,minutes:19,
  title:"Strong orientations and two-way bridges",
  objective:"Find the fewest roads that must stay two-way so every town can still reach every other town.",
  prerequisites:"Depth-first search, discovery times, low-link values and bridges.",
  analogy:"A traffic planner can turn the streets around a block into a one-way loop. The only road into a cul-de-sac still has to carry traffic both in and out.",
  explanation:"Start a depth-first search at 0. Point each tree edge away from the root and each non-tree edge from descendant to ancestor. Track the earliest discovery time reachable from each subtree by descending and then using at most one back edge. If low[child] exceeds the parent’s discovery time, the connecting edge is a bridge. Keep that road two-way. The programs count these roads without needing to store the orientations.",
  invariant:"A bridge is the sole connection across its cut, so losing either direction makes a trip impossible. Conversely, the root can reach every vertex down tree edges. Each non-bridge child can follow tree edges down and a back edge up to its parent or an earlier ancestor. A bridge child can simply travel back along the bridge. Repeating these escapes reaches the root, proving that the bridge count suffices.",
  pseudocode:"visit(u, parentEdge):\n  tin[u] = low[u] = next discovery time\n  for each incident edge e to v except parentEdge:\n    if v is new:\n      visit(v, e)\n      low[u] = min(low[u], low[v])\n      count a bridge if low[v] > tin[u]\n    else: low[u] = min(low[u], tin[v])\nvisit(0, none)\nreturn bridge count or −1 if disconnected",
  time:"O(n + m) because DFS examines both ends of every road once",
  space:"O(n + m) for adjacency lists, vertex labels and recursion",
  trace:[
    ["All roads open · start at 0","An arrow marks a one-way road. A line without an arrow carries traffic both ways. The triangle has a detour, while town 3 has just one neighbor."],
    ["Discover 1 · point 0 → 1","Set discovery times of 0 and 1 to 0 and 1. The DFS tree goes away from the root. A return path will have to use another road."],
    ["Discover 2 · point 1 → 2","Set the discovery time of 2 to 2. Pin town 2 and inspect its road back to the root. The next direction determines whether traffic can return."],
    ["Back edge · point 2 → 0","This edge lowers low[2] to 0. Its return path also serves town 1. Every town on the triangle can now reach the other two."],
    ["Visit 3 · keep 2–3 two-way","Town 3 cannot escape its subtree. Its low value of 3 exceeds the discovery time 2 of its parent. Leaving the bridge two-way gives every town a path to and from 0. The minimum is 1."],
  ],
  misconception:"Skipping every edge to the parent hides a second parallel road. Skip only the exact edge ID that brought DFS here.",
  debug:"Test two towns joined by two roads. Point one each way and no road needs to stay two-way.",
  fill:"What does equality between low[child] and the parent’s discovery time tell you about a return path?",
  edgeCases:["A disconnected map cannot be repaired by choosing directions.","Every edge of a tree must stay two-way.","Parallel roads can give each other a return path."],
  revision:"Prove separately that every vertex can be reached from the root and that every vertex can return to the root.",
  further:"Record the direction assigned to each road and verify reachability from the root in both the result and its transpose.",
  quiz:{question:"A bridge joins two directed cycles. How many two-way roads are essential?",answers:["0","1","2"],correct:1,feedback:"Each cycle supports travel around its own towns. Crossing between cycles in both directions requires the bridge."},
  practice:{
    title:"One-way street plan",
    description:"Every road initially works in both directions. Turn any number of roads into one-way streets. Every town must be able to reach every other town by following the resulting directions. Minimize the number left two-way.",
    format:"Read n m followed by m undirected road pairs u v. Print the minimum number of two-way roads or −1 if impossible.",
    constraints:"1 ≤ n ≤ 200, 0 ≤ m ≤ 500, 0 ≤ u,v < n and u ≠ v. Parallel roads have different IDs.",
    input:"4 4\n0 1\n1 2\n2 0\n2 3\n",output:"1\n",
    hints:["Which roads have no detour if you remove them?","Count bridges with a low-link DFS and check that the traversal reached all towns."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[200], to[1000], nextEdge[1000], tin[200], low[200], timer, bridges;
static void add(int u, int v, int e) {
    to[e] = v;
    nextEdge[e] = head[u];
    head[u] = e;
}
static void visit(int u, int parentEdge) {
    tin[u] = low[u] = ++timer;
    for (int e = head[u]; e != -1; e = nextEdge[e]) {
        int id = e / 2, v = to[e];
        if (id == parentEdge) continue;
        if (!tin[v]) {
            visit(v, id);
            if (low[v] < low[u]) low[u] = low[v];
            if (low[v] > tin[u]) bridges++;
        } else if (tin[v] < low[u]) low[u] = tin[v];
    }
}
int main(void) {
    int n, m;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        add(u, v, 2*i);
        add(v, u, 2*i+1);
    }
    visit(0, -1);
    printf("%d\n", timer == n ? bridges : -1);
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
g = [[] for _ in range(n)]
for i in range(m):
    u, v = next(data), next(data)
    g[u].append((v, i))
    g[v].append((u, i))
tin, low = [-1] * n, [0] * n
timer = bridges = 0

def visit(u, parent_edge):
    global timer, bridges
    tin[u] = low[u] = timer
    timer += 1
    for v, edge in g[u]:
        if edge == parent_edge:
            continue
        if tin[v] < 0:
            visit(v, edge)
            low[u] = min(low[u], low[v])
            if low[v] > tin[u]:
                bridges += 1
        else:
            low[u] = min(low[u], tin[v])

visit(0, -1)
print(bridges if timer == n else -1)`,
    java:String.raw`import java.util.*;

public class Main {
    static List<List<int[]>> g = new ArrayList<>();
    static int[] tin, low;
    static int timer, bridges;
    static void visit(int u, int parentEdge) {
        tin[u] = low[u] = ++timer;
        for (int[] e : g.get(u)) {
            int v = e[0], id = e[1];
            if (id == parentEdge) continue;
            if (tin[v] == 0) {
                visit(v, id);
                low[u] = Math.min(low[u], low[v]);
                if (low[v] > tin[u]) bridges++;
            } else low[u] = Math.min(low[u], tin[v]);
        }
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        tin = new int[n];
        low = new int[n];
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            g.get(u).add(new int[]{v, i});
            g.get(v).add(new int[]{u, i});
        }
        visit(0, -1);
        System.out.println(timer == n ? bridges : -1);
    }
}`,
  },
}]);
