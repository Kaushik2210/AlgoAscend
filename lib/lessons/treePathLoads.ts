import { defineTopics } from "./define.ts";

export const treePathLoads = defineTopics([{
  id:"tree-path-loads",stage:6,minutes:19,
  title:"Tree path loads with difference marks",
  objective:"Count how many trips cross each tree edge without walking every route.",
  prerequisites:"Rooted trees, lowest common ancestors and binary lifting.",
  analogy:"Two passengers leave a mark at their stations. Their marks travel toward the root and cancel where their routes meet. Each road reports the marks that actually crossed it.",
  explanation:"Root the tree at 0. For each trip u to v, add one at both endpoints and subtract two at their lowest common ancestor. Accumulate marks from children to parents in reverse traversal order. The accumulated value at each non-root vertex is the load of the edge to its parent. Save the original edge index to print loads in input order.",
  invariant:"Cut the parent edge of x. If both endpoints lie in x’s subtree, their common ancestor does too, so the net contribution is zero. If neither lies inside, all three marks are outside. With just one endpoint inside, the common ancestor is outside and the net contribution is one. Exactly those separated trips cross the cut.",
  pseudocode:"root at 0 and build ancestor jumps\nfor each trip (u,v):\n  mark[u]++, mark[v]++\n  mark[LCA(u,v)] -= 2\nfor each non-root v in reverse order:\n  load[parentEdge[v]] = mark[v]\n  mark[parent[v]] += mark[v]",
  time:"O((n + q) log n) for the ancestor table, q trips and one accumulation",
  space:"O(n log n) for ancestor jumps, tree edges and marks",
  trace:[
    ["Trip 3 to 2 · meet at 0","The unique route crosses 3–1, 1–0 and 0–2. Mark both endpoints +1. Vertex 0 gets −2, stopping the two contributions at their meeting point."],
    ["Trip 3 to 4 · meet at 1","The trip stays inside the branch below 1. Add one at 3 and 4 and subtract two at 1. Pin 1 to follow its negative balance."],
    ["Trip 1 to 2 · meet at 0","Add one at 1 and 2 and subtract two at 0. Now vertex 1 holds −1 before collecting the two marks at 3 and the one at 4."],
    ["Collect upward · loads 2, 2, 2, 1","Vertex 1 totals −1 + 2 + 1 = 2. It sends two toward 0. Vertex 2 also sends two. At 0 these cancel −4, so the final root balance is zero."],
  ],
  misconception:"Subtracting just one at the common ancestor leaks a mark above the path. Both endpoint contributions must stop there.",
  debug:"Check that the final root balance is zero and every edge load is nonnegative.",
  fill:"Why does a trip entirely inside one subtree contribute zero on its parent edge?",
  edgeCases:["A trip to the same town cancels immediately.","Repeated trips count separately.","A path can start at its own lowest common ancestor."],
  revision:"Remove trip 3 to 4. Which two loads fall, and why does edge 0–1 keep its load?",
  further:"Give trips passenger counts by multiplying all three marks by the same weight.",
  quiz:{question:"A vertex starts at −2 and its children send three and four. What load reaches its parent?",answers:["5","7","9"],correct:0,feedback:"Combine the signed marks. Three plus four minus two leaves five."},
  practice:{
    title:"Traffic on each road",
    description:"Each trip uses the unique simple path between its towns. Count the trips using each undirected road in either direction.",
    format:"Read n q, then n−1 roads u v in a tree and q trips s t. Print the n−1 loads separated by spaces in the original road order.",
    constraints:"2 ≤ n ≤ 500, 0 ≤ q ≤ 1000. Towns are numbered from 0 through n−1.",
    input:"5 3\n0 1\n0 2\n1 3\n1 4\n3 2\n3 4\n1 2\n",output:"2 2 2 1\n",
    hints:["The path crosses a cut if exactly one endpoint lies on each side.","Store parent edges during traversal. Accumulate in reverse so all children finish first."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define LOG 9
static int head[500], to[1000], link[1000], up[LOG][500], depth[500];
static int mark[500], edge[500], load[500];
static void add(int u, int v, int e) {
    to[e] = v;
    link[e] = head[u];
    head[u] = e;
}
static int lca(int a, int b) {
    if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
    int gap = depth[a]-depth[b];
    for (int j = 0; j < LOG; j++) if (gap & (1<<j)) a = up[j][a];
    if (a == b) return a;
    for (int j = LOG-1; j >= 0; j--) if (up[j][a] != up[j][b]) {
        a = up[j][a];
        b = up[j][b];
    }
    return up[0][a];
}
int main(void) {
    int n, q, a, b, order[500] = {0}, size = 1;
    if (scanf("%d%d", &n, &q) != 2) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < n-1; i++) {
        if (scanf("%d%d", &a, &b) != 2) return 1;
        add(a,b,2*i);
        add(b,a,2*i+1);
    }
    for (int i = 0; i < size; i++) {
        int u = order[i];
        for (int e = head[u]; e >= 0; e = link[e]) {
            int v = to[e];
            if (v == up[0][u]) continue;
            up[0][v] = u;
            depth[v] = depth[u]+1;
            edge[v] = e/2;
            order[size++] = v;
        }
    }
    for (int j = 1; j < LOG; j++)
        for (int v = 0; v < n; v++) up[j][v] = up[j-1][up[j-1][v]];
    while (q--) {
        if (scanf("%d%d", &a, &b) != 2) return 1;
        mark[a]++;
        mark[b]++;
        mark[lca(a,b)] -= 2;
    }
    for (int i = n-1; i > 0; i--) {
        int v = order[i];
        load[edge[v]] = mark[v];
        mark[up[0][v]] += mark[v];
    }
    for (int i = 0; i < n-1; i++) printf("%d%c",load[i],i == n-2 ? '\n' : ' ');
    return 0;
}`,
    python:String.raw`n, q = map(int, input().split())
adj = [[] for _ in range(n)]
for i in range(n-1):
    a, b = map(int, input().split())
    adj[a].append((b,i))
    adj[b].append((a,i))
parent, depth, edge = [0]*n, [0]*n, [0]*n
order = [0]
for u in order:
    for v, i in adj[u]:
        if v == parent[u]:
            continue
        parent[v], depth[v], edge[v] = u, depth[u]+1, i
        order.append(v)
up = [parent]
for _ in range(1, n.bit_length()):
    p = up[-1]
    up.append([p[p[v]] for v in range(n)])

def lca(a, b):
    if depth[a] < depth[b]:
        a, b = b, a
    gap = depth[a]-depth[b]
    for j, p in enumerate(up):
        if gap & (1 << j):
            a = p[a]
    if a == b:
        return a
    for p in reversed(up):
        if p[a] != p[b]:
            a, b = p[a], p[b]
    return parent[a]

mark, load = [0]*n, [0]*(n-1)
for _ in range(q):
    a, b = map(int, input().split())
    mark[a] += 1
    mark[b] += 1
    mark[lca(a,b)] -= 2
for v in reversed(order[1:]):
    load[edge[v]] = mark[v]
    mark[parent[v]] += mark[v]
print(*load)`,
    java:String.raw`import java.util.*;

public class Main {
    static int[][] up;
    static int[] depth;
    static int lca(int a, int b) {
        if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
        int gap = depth[a]-depth[b];
        for (int j = 0; j < up.length; j++)
            if ((gap & (1<<j)) != 0) a = up[j][a];
        if (a == b) return a;
        for (int j = up.length-1; j >= 0; j--) if (up[j][a] != up[j][b]) {
            a = up[j][a];
            b = up[j][b];
        }
        return up[0][a];
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), q = in.nextInt();
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int i = 0; i < n-1; i++) {
            int a = in.nextInt(), b = in.nextInt();
            adj.get(a).add(new int[]{b,i});
            adj.get(b).add(new int[]{a,i});
        }
        up = new int[9][n];
        depth = new int[n];
        int[] edge = new int[n], order = new int[n];
        int size = 1;
        for (int i = 0; i < size; i++) {
            int u = order[i];
            for (int[] e : adj.get(u)) {
                int v = e[0];
                if (v == up[0][u]) continue;
                up[0][v] = u;
                depth[v] = depth[u]+1;
                edge[v] = e[1];
                order[size++] = v;
            }
        }
        for (int j = 1; j < up.length; j++)
            for (int v = 0; v < n; v++) up[j][v] = up[j-1][up[j-1][v]];
        int[] mark = new int[n], load = new int[n-1];
        while (q-- > 0) {
            int a = in.nextInt(), b = in.nextInt();
            mark[a]++;
            mark[b]++;
            mark[lca(a,b)] -= 2;
        }
        for (int i = n-1; i > 0; i--) {
            int v = order[i];
            load[edge[v]] = mark[v];
            mark[up[0][v]] += mark[v];
        }
        StringJoiner out = new StringJoiner(" ");
        for (int val : load) out.add(String.valueOf(val));
        System.out.println(out);
    }
}`,
  },
}]);
