import { defineTopics } from "./define.ts";

export const reverseEdges = defineTopics([{
  id:"reverse-edge-deletions",stage:6,minutes:18,
  title:"Offline connectivity by reversing deletions",
  objective:"Count components after each edge deletion using a disjoint-set structure that only needs to merge groups.",
  prerequisites:"Undirected graphs, connected components and disjoint-set union.",
  analogy:"A crew closes roads one by one. Start with the final road map and replay the closures backward, reopening one road at a time.",
  explanation:"Mark every edge scheduled for deletion. Build the final graph by joining endpoints of all unmarked edges. Start a component counter at the number of vertices and decrement it only for successful merges. Walk the deletion list backward. Before restoring an edge, save the counter at that deletion’s original position. Return the saved counts in forward order.",
  invariant:"Just before restoring deletion i, the structure represents the graph immediately after deletion i. Restoring its edge joins two components or leaves one component unchanged. This gives exactly the state after deletion i−1.",
  pseudocode:"components = n\njoin endpoints of all edges that survive\nfor i from q−1 down to 0:\n  answer[i] = components\n  if endpoints of removed[i] have different roots:\n    unite them and decrement components\nprint answer in forward order",
  time:"O((n + m + q) × α(n)) amortized using union by size and path compression",
  space:"O(n + m + q) for the groups, edges and deletion order",
  trace:[
    ["After all closures · 3 groups","Edge IDs 0, 1, 2, 3 connect 0–1, 1–2, 2–0, 2–3. Close IDs 2, 3, 1 in that order. Only 0–1 survives. Store 3 in the last answer slot."],
    ["Restore edge 1 · 2 groups","Reopen 1–2. Vertices 0, 1 and 2 share a group, while 3 is isolated. Store 2 in the middle slot."],
    ["Restore edge 3 · 1 group","Reopen 2–3. Every vertex is connected, so the first answer is 1. Only the closing side of the triangle is still missing."],
    ["Restore edge 2 · still 1 group","The path 2–1–0 already connects the endpoints. No merge occurs. Read the stored answers in the original order to get 1, 2, 3."],
  ],
  misconception:"Saving the count after restoring the edge reports the state just before that closure.",
  debug:"Delete the only edge of a two-vertex graph. The recorded count must be 2 even though the final reverse merge leaves 1.",
  fill:"Which condition must hold before the component counter decreases?",
  edgeCases:["Two parallel edges have distinct IDs.","A self-loop cannot merge components.","The initial graph may already be disconnected."],
  revision:"List the edge IDs still present just before each reverse step and match them to the forward timeline.",
  further:"Extend the saved answer to include the size of the largest connected group after each closure.",
  quiz:{question:"Restoring an edge joins vertices with the same root. How does the count change?",answers:["It decreases by one","It stays the same","It increases by one"],correct:1,feedback:"An existing path already links those vertices. The added edge provides another route inside one component."},
  practice:{
    title:"Road closure log",
    description:"An undirected network closes q different roads in a known order. Count connected components immediately after each closure. Include isolated vertices.",
    format:"Read n m q, then m pairs u v, then q distinct edge IDs. Vertices and edge IDs start at 0. Print q counts in closure order separated by spaces.",
    constraints:"1 ≤ n ≤ 500, 1 ≤ q ≤ m ≤ 1000, 0 ≤ u,v < n. IDs follow input order. Parallel roads and loops are allowed.",
    input:"4 4 3\n0 1\n1 2\n2 0\n2 3\n2 3 1\n",output:"1 2 3\n",
    hints:["First build the graph left after all closures.","Record the count before each reverse union. Write to the original query index."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int parent[500], size[500];
static int root(int x) {
    if (parent[x] != x) parent[x] = root(parent[x]);
    return parent[x];
}
static int join(int a, int b) {
    a = root(a);
    b = root(b);
    if (a == b) return 0;
    if (size[a] < size[b]) { int t = a; a = b; b = t; }
    parent[b] = a;
    size[a] += size[b];
    return 1;
}
int main(void) {
    int n, m, q, u[1000], v[1000], order[1000], ans[1000], gone[1000] = {0};
    if (scanf("%d%d%d", &n, &m, &q) != 3) return 1;
    for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    for (int i = 0; i < m; i++)
        if (scanf("%d%d", &u[i], &v[i]) != 2) return 1;
    for (int i = 0; i < q; i++) {
        if (scanf("%d", &order[i]) != 1) return 1;
        gone[order[i]] = 1;
    }
    int groups = n;
    for (int e = 0; e < m; e++)
        if (!gone[e]) groups -= join(u[e], v[e]);
    for (int i = q - 1; i >= 0; i--) {
        int e = order[i];
        ans[i] = groups;
        groups -= join(u[e], v[e]);
    }
    for (int i = 0; i < q; i++) printf("%d%c", ans[i], i + 1 == q ? '\n' : ' ');
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.read().split()))
n, m, q = next(data), next(data), next(data)
edges = [(next(data), next(data)) for _ in range(m)]
order = list(data)
gone = set(order)
parent, size = list(range(n)), [1] * n

def root(x):
    if parent[x] != x:
        parent[x] = root(parent[x])
    return parent[x]

def join(a, b):
    a, b = root(a), root(b)
    if a == b:
        return 0
    if size[a] < size[b]:
        a, b = b, a
    parent[b] = a
    size[a] += size[b]
    return 1

groups = n
for e, edge in enumerate(edges):
    if e not in gone:
        groups -= join(*edge)
ans = [0] * q
for i in reversed(range(q)):
    ans[i] = groups
    groups -= join(*edges[order[i]])
print(*ans)`,
    java:String.raw`import java.util.*;

public class Main {
    static int[] parent, size;
    static int root(int x) {
        if (parent[x] != x) parent[x] = root(parent[x]);
        return parent[x];
    }
    static int join(int a, int b) {
        a = root(a);
        b = root(b);
        if (a == b) return 0;
        if (size[a] < size[b]) { int t = a; a = b; b = t; }
        parent[b] = a;
        size[a] += size[b];
        return 1;
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        parent = new int[n];
        size = new int[n];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        int[] u = new int[m], v = new int[m], order = new int[q], ans = new int[q];
        boolean[] gone = new boolean[m];
        for (int i = 0; i < m; i++) { u[i] = in.nextInt(); v[i] = in.nextInt(); }
        for (int i = 0; i < q; i++) {
            order[i] = in.nextInt();
            gone[order[i]] = true;
        }
        int groups = n;
        for (int e = 0; e < m; e++)
            if (!gone[e]) groups -= join(u[e], v[e]);
        for (int i = q - 1; i >= 0; i--) {
            int e = order[i];
            ans[i] = groups;
            groups -= join(u[e], v[e]);
        }
        StringJoiner out = new StringJoiner(" ");
        for (int count : ans) out.add(Integer.toString(count));
        System.out.println(out);
    }
}`,
  },
}]);
