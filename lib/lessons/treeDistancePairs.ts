import { defineTopics } from "./define.ts";

export const treeDistancePairs = defineTopics([{
  id:"tree-distance-pairs",stage:14,minutes:30,
  title:"Coding mock: Pairs exactly k roads apart",
  objective:"Count unordered vertex pairs at a fixed tree distance by combining depth counts from different branches.",
  prerequisites:"Tree traversal, subtree DP and counting pairs.",
  analogy:"Two hikers meet at the town where their paths first join. Their distances to that meeting point add up to the distance between them.",
  explanation:"Root the tree at 0 and process children before parents. Initialize count[u][0] = 1 for town u. When joining a child v, its vertices at depth d are d+1 roads from u. Match them with previously merged vertices at depth k−1−d from u. Only after counting these pairs, shift the child counts by one and add them to the parent.",
  invariant:"Every pair has a unique lowest common ancestor. At that ancestor the later branch to be merged supplies one endpoint, and the previously merged side supplies the other, possibly the ancestor itself. The depth sum enforces distance k. Counting before merging excludes pairs internal to the new child and counts every eligible pair exactly once.",
  pseudocode:"set count[u][0] = 1 for each vertex\nbuild a parent-before-child traversal order\nfor each nonroot v in reverse order:\n  u = parent[v]\n  for d from 0 through k−1:\n    add count[v][d] × count[u][k−1−d] to answer\n  for d from 0 through k−1:\n    add count[v][d] to count[u][d+1]\nreturn answer",
  time:"O(n × k) for two scans of k entries per tree edge",
  space:"O(n × k) for depth counts and the linear traversal arrays",
  trace:[
    ["Distance 2 · root at 0","Town 0 has children 1, 2 and 3. Town 4 hangs below 3. The numbers show pairs counted at each meeting point. We can merge sibling branches in any order."],
    ["Merge 1 and 2 · one pair","A leaf is one road from 0. Matching the two leaves gives pair (1,2). At the root we now have one town at depth zero and two at depth one."],
    ["Prepare branch 3 · depths 1 and 2","Town 3 is one road from 0. Town 4 is two roads from 0. Neither has joined the root counts yet. Consider which old depths can match each one."],
    ["Join the last branch · four pairs","Town 3 matches towns 1 and 2. Town 4 matches the root itself. Add these three new pairs to (1,2) for a total of four."],
  ],
  misconception:"Merging the child first lets it pair with itself and can count paths that never go through the parent.",
  debug:"Use a star and set k to two. With four leaves there are six unordered leaf pairs. Reversing a pair does not create another one.",
  fill:"Why does a depth d measured from the child consume d+1 roads of the target distance?",
  edgeCases:["At k = 1 every edge supplies one pair.","A target longer than the diameter gives zero.","A parent can be an endpoint through depth zero."],
  revision:"Repeat the example at k = 3 and identify the two matching pairs.",
  further:"Record the number of qualifying pairs whose lowest common ancestor is each town.",
  quiz:{question:"At k = 5 a vertex is two edges below the child root. What depth from the parent must its partner have?",answers:["3","2","1"],correct:1,feedback:"Crossing the child edge raises the first distance to three. Its partner must be two roads from the parent."},
  practice:{
    title:"Match the survey stations",
    description:"Count unordered pairs of distinct towns whose unique connecting path in an unweighted tree contains exactly k roads.",
    format:"Read n k and then n−1 undirected pairs u v. Print the number of qualifying pairs.",
    constraints:"1 ≤ n ≤ 500, 1 ≤ k ≤ n. Towns are numbered 0 through n−1. The graph is a tree.",
    input:"5 2\n0 1\n0 2\n0 3\n3 4\n",output:"4\n",
    hints:["For each vertex remember counts at each depth in the part already merged.","Count cross-branch pairs before adding the new child. Remember that the child edge costs one road."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[500], to[1000], nextEdge[1000], cnt[500][501];
static void add(int u, int v, int e) {
    to[e] = v;
    nextEdge[e] = head[u];
    head[u] = e;
}
int main(void) {
    int n, k, parent[500], order[500] = {0}, size = 1;
    if (scanf("%d%d", &n, &k) != 2) return 1;
    for (int i = 0; i < n; i++) {
        head[i] = -1;
        cnt[i][0] = 1;
    }
    for (int i = 1; i < n; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        add(u, v, 2*i);
        add(v, u, 2*i+1);
    }
    parent[0] = -1;
    for (int i = 0; i < size; i++) {
        int u = order[i];
        for (int e = head[u]; e != -1; e = nextEdge[e]) {
            int v = to[e];
            if (v == parent[u]) continue;
            parent[v] = u;
            order[size++] = v;
        }
    }
    int answer = 0;
    for (int i = n-1; i > 0; i--) {
        int v = order[i], u = parent[v];
        for (int d = 0; d < k; d++) answer += cnt[v][d]*cnt[u][k-1-d];
        for (int d = 0; d < k; d++) cnt[u][d+1] += cnt[v][d];
    }
    printf("%d\n", answer);
    return 0;
}`,
    python:String.raw`import sys

it = iter(map(int, sys.stdin.read().split()))
n, k = next(it), next(it)
adj = [[] for _ in range(n)]
for _ in range(n-1):
    u, v = next(it), next(it)
    adj[u].append(v)
    adj[v].append(u)
order = [0]
parent = [-1] * n
for u in order:
    for v in adj[u]:
        if v != parent[u]:
            parent[v] = u
            order.append(v)
cnt = [[1] + [0]*k for _ in range(n)]
answer = 0
for v in reversed(order[1:]):
    u = parent[v]
    for d in range(k):
        answer += cnt[v][d]*cnt[u][k-1-d]
    for d in range(k):
        cnt[u][d+1] += cnt[v][d]
print(answer)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), k = in.nextInt();
        List<List<Integer>> adj = new ArrayList<>();
        int[][] cnt = new int[n][k+1];
        for (int i = 0; i < n; i++) {
            adj.add(new ArrayList<>());
            cnt[i][0] = 1;
        }
        for (int i = 1; i < n; i++) {
            int u = in.nextInt(), v = in.nextInt();
            adj.get(u).add(v);
            adj.get(v).add(u);
        }
        int[] parent = new int[n], order = new int[n];
        parent[0] = -1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int u = order[i];
            for (int v : adj.get(u)) if (v != parent[u]) {
                parent[v] = u;
                order[size++] = v;
            }
        }
        int answer = 0;
        for (int i = n-1; i > 0; i--) {
            int v = order[i], u = parent[v];
            for (int d = 0; d < k; d++) answer += cnt[v][d]*cnt[u][k-1-d];
            for (int d = 0; d < k; d++) cnt[u][d+1] += cnt[v][d];
        }
        System.out.println(answer);
    }
}`,
  },
}]);
