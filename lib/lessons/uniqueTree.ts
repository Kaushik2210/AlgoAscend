import { defineTopics } from "./define.ts";

export const uniqueTree = defineTopics([{
  id:"unique-spanning-tree",stage:6,minutes:19,
  title:"Is the minimum spanning tree unique?",
  objective:"Prove whether another set of roads can span the same network at the minimum cost.",
  prerequisites:"Kruskal’s algorithm, disjoint sets and spanning trees.",
  analogy:"A council has a cheapest road plan. Temporarily cancel one contract and see whether a replacement plan can still meet the same budget.",
  explanation:"Sort roads once by weight. Run Kruskal to obtain a minimum tree and remember the chosen edge IDs. If fewer than n−1 edges were chosen, the graph is disconnected. Otherwise rerun Kruskal once for each chosen edge, omitting just that ID. A complete replacement of equal cost proves that more than one minimum tree exists.",
  invariant:"Any different spanning tree must omit at least one edge of the first tree because both have n−1 edges. On the run that bans that edge, the alternative remains available. The new optimum cannot beat the unrestricted minimum. Equality in any complete run is therefore necessary and sufficient for a second minimum tree.",
  pseudocode:"sort edges by weight, breaking ties by input order\nbase, chosen = Kruskal(no omission)\nif fewer than n−1 edges: return IMPOSSIBLE\nfor edge in chosen:\n  cost, tree = Kruskal(omit edge)\n  if tree spans and cost == base: return MULTIPLE\nreturn UNIQUE",
  time:"O(m log m + n × (n + m × α(n))) with one sort and at most n disjoint-set scans",
  space:"O(n + m) for roads, selected IDs and the disjoint sets",
  trace:[
    ["Take two roads · cost 3","Join 0–1 for 1 and 1–2 for 2. Vertex 3 is still isolated. Two roads of weight 3 can reach it."],
    ["First tree · cost 6","Break the tie by input order and take 2–3. The path 0–1–2–3 spans all four vertices. Keep this tree as the reference."],
    ["Ban 2–3 · cost so far 3","Rebuild without the dashed road. The cheap links still join 0, 1 and 2. Inspect 3 and find the remaining way to connect it."],
    ["Alternative tree · cost 6","Taking 0–3 completes the second tree for 1 + 2 + 3. The trees differ by one road and have equal minimum cost, so the verdict is MULTIPLE."],
  ],
  misconception:"Two equal edge weights alone do not imply multiple optimal trees. Both edges could be indispensable bridges.",
  debug:"Use a three-vertex chain with both costs equal to 5. Removing either edge disconnects the chain. Its only tree is unique.",
  fill:"Why is it enough to try omissions from the first tree instead of from every road in the input?",
  edgeCases:["A one-vertex network has one empty tree.","Parallel roads have distinct IDs even at equal prices.","A cheaper disconnected forest is never a replacement tree."],
  revision:"Explain why a second minimum tree must survive at least one of the omission tests.",
  further:"For a faster test, add each unused edge to the first tree and compare its weight with the maximum on the tree path it closes.",
  quiz:{question:"A banned-edge run costs less but selects only n−2 roads. What has it found?",answers:["A new optimum","A disconnected forest","A second minimum tree"],correct:1,feedback:"A spanning tree needs n−1 edges. Compare prices only after establishing connectivity."},
  practice:{
    title:"Audit the cheapest network",
    description:"Find whether an undirected weighted graph has no spanning tree, exactly one minimum spanning tree or several minimum spanning trees. Different input road IDs count as distinct choices.",
    format:"Read n m and m triples u v cost. Print IMPOSSIBLE, UNIQUE or MULTIPLE.",
    constraints:"1 ≤ n ≤ 100, 0 ≤ m ≤ 400, 0 ≤ u,v < n and 0 ≤ cost ≤ 10000. Parallel roads are allowed.",
    input:"4 5\n0 1 1\n1 2 2\n2 3 3\n0 3 3\n0 2 6\n",output:"MULTIPLE\n",
    hints:["Compute one cheapest tree and save its road indices.","Ban one selected road at a time. Only an equal-cost complete tree disproves uniqueness."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <stdlib.h>
typedef struct { int u, v, w, id; } Edge;
static Edge edges[400];
static int parent[100], size[100], chosen[100];
static int cmp(const void *a, const void *b) {
    const Edge *x = a, *y = b;
    return x->w == y->w ? x->id - y->id : x->w - y->w;
}
static int root(int x) {
    if (x != parent[x]) parent[x] = root(parent[x]);
    return parent[x];
}
static int tree(int n, int m, int ban) {
    int count = 0, cost = 0;
    for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    for (int i = 0; i < m; i++) {
        Edge e = edges[i];
        if (e.id == ban) continue;
        int u = root(e.u), v = root(e.v);
        if (u == v) continue;
        if (size[u] < size[v]) { int t = u; u = v; v = t; }
        parent[v] = u;
        size[u] += size[v];
        if (ban == -1) chosen[count] = e.id;
        count++;
        cost += e.w;
    }
    return count == n-1 ? cost : -1;
}
int main(void) {
    int n, m;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < m; i++) {
        Edge *e = &edges[i];
        if (scanf("%d%d%d", &e->u, &e->v, &e->w) != 3) return 1;
        e->id = i;
    }
    qsort(edges, m, sizeof(Edge), cmp);
    int base = tree(n, m, -1);
    if (base < 0) { puts("IMPOSSIBLE"); return 0; }
    for (int i = 0; i < n-1; i++)
        if (tree(n, m, chosen[i]) == base) { puts("MULTIPLE"); return 0; }
    puts("UNIQUE");
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
edges = []
for i in range(m):
    u, v, w = next(data), next(data), next(data)
    edges.append((w, i, u, v))
edges.sort()

def tree(ban):
    parent, size = list(range(n)), [1] * n
    def root(x):
        if parent[x] != x:
            parent[x] = root(parent[x])
        return parent[x]
    cost, chosen = 0, []
    for w, i, u, v in edges:
        if i == ban:
            continue
        a, b = root(u), root(v)
        if a == b:
            continue
        if size[a] < size[b]:
            a, b = b, a
        parent[b] = a
        size[a] += size[b]
        chosen.append(i)
        cost += w
    return (cost if len(chosen) == n-1 else -1), chosen

base, chosen = tree(-1)
if base < 0:
    print("IMPOSSIBLE")
elif any(tree(i)[0] == base for i in chosen):
    print("MULTIPLE")
else:
    print("UNIQUE")`,
    java:String.raw`import java.util.*;

public class Main {
    static int[] parent, size, chosen;
    static int[][] edges;
    static int root(int u) {
        if (parent[u] != u) parent[u] = root(parent[u]);
        return parent[u];
    }
    static int tree(int n, int ban) {
        int cost = 0, count = 0;
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        for (int[] e : edges) {
            if (e[3] == ban) continue;
            int a = root(e[0]), b = root(e[1]);
            if (a == b) continue;
            if (size[a] < size[b]) { int t = a; a = b; b = t; }
            parent[b] = a;
            size[a] += size[b];
            if (ban == -1) chosen[count] = e[3];
            count++;
            cost += e[2];
        }
        return count == n-1 ? cost : -1;
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        parent = new int[n];
        size = new int[n];
        chosen = new int[n-1];
        edges = new int[m][4];
        for (int i = 0; i < m; i++)
            edges[i] = new int[]{in.nextInt(), in.nextInt(), in.nextInt(), i};
        Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));
        int base = tree(n, -1);
        if (base < 0) { System.out.println("IMPOSSIBLE"); return; }
        for (int id : chosen)
            if (tree(n, id) == base) { System.out.println("MULTIPLE"); return; }
        System.out.println("UNIQUE");
    }
}`,
  },
}]);
