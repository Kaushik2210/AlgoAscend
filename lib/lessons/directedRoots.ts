import { defineTopics } from "./define.ts";

export const directedRoots = defineTopics([{
  id:"directed-tree-roots",stage:6,minutes:19,
  title:"Reverse roads for every possible root",
  objective:"Compute the number of reversals each town needs to reach the whole directed tree in two linear passes.",
  prerequisites:"Rooted trees, adjacency lists and parent-before-child traversal.",
  analogy:"A courier starts at a depot and must be able to send parcels to every town. Move the depot across one road. Only that road changes which side contains the depot.",
  explanation:"Store each input arrow in both traversal directions. Give its forward direction a cost of zero and its backward direction a cost of one. Starting at 0, sum those costs along the tree and record the order of discovery. Visit the order again. For a child reached at cost c, replace c by 1−c in its parent’s answer. The arrows in the diagram always show the original roads.",
  invariant:"Removing any tree edge separates two sides. To reach every town from a root, the road must point from the side containing the root toward the other side. Moving the root to a neighbor changes sides for exactly their shared edge. Its contribution flips, proving answer[child] = answer[parent] + 1 − 2c.",
  pseudocode:"visit from 0, ignoring arrow direction\nfor each newly discovered child v:\n  record parent[v] and traversal cost c[v]\n  add c[v] to answer[0]\nfor v in discovery order after 0:\n  answer[v] = answer[parent[v]] + 1 − 2 × c[v]\nreturn all answers",
  time:"O(n) since a tree has n−1 edges",
  space:"O(n) for paired adjacency entries and discovery order",
  trace:[
    ["Start at 0 · one reversal","Follow 0 → 1 and 1 → 3. The remaining town 2 points toward 1. Only the dashed road needs reversing from this start."],
    ["Move to 1 · two reversals","Road 0 → 1 used to work. It now needs to point toward 0. The road from 2 still needs reversing, so the cost rises to two."],
    ["Move to 2 · one reversal","Road 2 → 1 now points away from the depot, saving one reversal. Only 0 → 1 still points the wrong way."],
    ["Branch from 1 to 3 · three reversals","Use the answer at the parent 1 again. The arrow 1 → 3 used to work and now needs reversing. The four answers in town order are 1, 2, 1 and 3."],
  ],
  misconception:"The previous town in the traversal can be a sibling. Use the stored parent’s answer for each move.",
  debug:"For the chain 0 → 1 → 2, the answers must increase from 0 to 1 to 2. A decreasing result means the cost signs are reversed.",
  fill:"Which edge changes the side containing the root when you move from a parent to its child?",
  edgeCases:["A single town costs zero.","An outward star costs zero at the center.","Several towns can tie for the minimum."],
  revision:"Pin town 1. Explain why moving from it to 2 saves a reversal but moving to 3 adds one.",
  further:"Give roads different reversal fees and derive the signed change when moving the depot across a road.",
  quiz:{question:"Moving along an original arrow from u to v changes the answer by how much?",answers:["+1","0","−1"],correct:0,feedback:"The edge originally worked from u. From v it must point back to u, costing one more reversal."},
  practice:{
    title:"Price each depot",
    description:"The undirected roads form a tree. Each road initially points in one direction. For every possible starting town, find the minimum number of roads to reverse so all towns are reachable from it. Start from the original directions for every answer.",
    format:"Read n and then n−1 arrows u v meaning u to v. Print n space-separated counts in order from town 0 to town n−1.",
    constraints:"1 ≤ n ≤ 500. Towns are numbered 0 through n−1.",
    input:"4\n0 1\n2 1\n1 3\n",output:"1 2 1 3\n",
    hints:["Count wrong-way edges with 0 as the root first.","Move across one road. Its direction requirement flips and all others stay fixed."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[500], to[1000], nextEdge[1000], cost[1000];
static void add(int u, int v, int e, int c) {
    to[e] = v;
    cost[e] = c;
    nextEdge[e] = head[u];
    head[u] = e;
}
int main(void) {
    int n, parent[500], order[500] = {0}, count = 1;
    int incoming[500], ans[500] = {0};
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 1; i < n; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        add(u, v, 2*i, 0);
        add(v, u, 2*i+1, 1);
    }
    parent[0] = -1;
    for (int i = 0; i < count; i++) {
        int u = order[i];
        for (int e = head[u]; e != -1; e = nextEdge[e]) {
            int v = to[e];
            if (v == parent[u]) continue;
            parent[v] = u;
            incoming[v] = cost[e];
            ans[0] += cost[e];
            order[count++] = v;
        }
    }
    for (int i = 1; i < n; i++) {
        int v = order[i];
        ans[v] = ans[parent[v]] + 1 - 2*incoming[v];
    }
    for (int i = 0; i < n; i++) printf("%d%c", ans[i], i+1 == n ? '\n' : ' ');
    return 0;
}`,
    python:String.raw`import sys

it = iter(map(int, sys.stdin.read().split()))
n = next(it)
adj = [[] for _ in range(n)]
for _ in range(n-1):
    u, v = next(it), next(it)
    adj[u].append((v, 0))
    adj[v].append((u, 1))
parent = [-1] * n
incoming = [0] * n
ans = [0] * n
order = [0]
for u in order:
    for v, cost in adj[u]:
        if v == parent[u]:
            continue
        parent[v], incoming[v] = u, cost
        ans[0] += cost
        order.append(v)
for v in order[1:]:
    ans[v] = ans[parent[v]] + 1 - 2*incoming[v]
print(*ans)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int i = 1; i < n; i++) {
            int u = in.nextInt(), v = in.nextInt();
            adj.get(u).add(new int[]{v, 0});
            adj.get(v).add(new int[]{u, 1});
        }
        int[] parent = new int[n], incoming = new int[n];
        int[] order = new int[n], ans = new int[n];
        parent[0] = -1;
        int count = 1;
        for (int i = 0; i < count; i++) {
            int u = order[i];
            for (int[] edge : adj.get(u)) {
                int v = edge[0];
                if (v == parent[u]) continue;
                parent[v] = u;
                incoming[v] = edge[1];
                ans[0] += edge[1];
                order[count++] = v;
            }
        }
        for (int i = 1; i < n; i++) {
            int v = order[i];
            ans[v] = ans[parent[v]] + 1 - 2*incoming[v];
        }
        StringJoiner line = new StringJoiner(" ");
        for (int a : ans) line.add(String.valueOf(a));
        System.out.println(line);
    }
}`,
  },
}]);
