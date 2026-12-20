import { defineTopics } from "./define.ts";

export const alternatingCover = defineTopics([{
  id:"alternating-vertex-cover",stage:6,minutes:19,
  title:"From a maximum matching to a vertex cover",
  objective:"Construct a smallest bipartite vertex cover by following alternating paths from unmatched left vertices.",
  prerequisites:"Bipartite graphs, maximum matching and graph traversal.",
  analogy:"Every cable connects a left rack to a right rack. You can inspect every cable by opening just one of its endpoint racks. A matching gives a lower bound on the number to open.",
  explanation:"Start at every unmatched left vertex. Follow unmatched edges from left to right and matched edges from right to left. Let Z be the reached vertices. Choose the left vertices outside Z and the right vertices inside Z. The diagram’s arrows describe allowed search directions on undirected links.",
  invariant:"Every reached right vertex has a partner or there would be an augmenting path. Matched partners are reached together because matched left vertices can only be entered from their partners. Every neighbor of a reached left vertex is thus reached. Each edge has a chosen endpoint. Exactly one endpoint per matched pair is chosen, with no extra vertices, meeting the matching lower bound.",
  pseudocode:"queue all unmatched left vertices and mark them\nwhile queue is nonempty:\n  pop left u\n  for each unmatched edge from u to unseen right v:\n    mark v and its matched partner p\n    enqueue p\nreturn unmarked left vertices and marked right vertices",
  time:"O(L × R + m) with a matrix for L left vertices and R right vertices",
  space:"O(L × R + L + R) for the matrix, partners and queue",
  trace:[
    ["Matching size 2 · start at L1","The matched pairs are L0 with R0 and L2 with R1. Their arrows point left. L1 is the only unmatched left vertex, so the search starts there."],
    ["Reach R0 · follow the unmatched link","From L1 move to R0. The edge between L2 and R0 also points right, so it cannot take us from R0 to L2."],
    ["Return to L0 · search ends","R0 takes us to L0 along the matched link. L0 has no unmatched edge to follow. The reached set is L1, R0 and L0."],
    ["Choose L2 and R0 · two racks","Choose the unreached left rack L2 and the reached right rack R0. All four cables touch one of them. The two matched cables have no shared endpoint, proving that one rack could never suffice."],
  ],
  misconception:"Following every edge in both directions turns the alternating search into an ordinary component search and can leave a cable uncovered.",
  debug:"With every left vertex matched the queue starts empty. The rule must then select all left vertices and no right vertices.",
  fill:"Why would reaching an unmatched right vertex contradict the supplied matching being maximum?",
  edgeCases:["Isolated left vertices are reached immediately.","An empty graph selects nothing.","Several different minimum covers may exist."],
  revision:"Identify the selected endpoint of each matched link and then check both unmatched links.",
  further:"Run an augmenting-path matching algorithm first so the input no longer needs to supply the matching.",
  quiz:{question:"A left vertex lies outside the reached set. What does the cover rule do?",answers:["Skip it","Select it","Select its entire component"],correct:1,feedback:"Select unreached left vertices and reached right vertices. A left vertex outside the search must already be matched."},
  practice:{
    title:"Inspect every cable",
    description:"A bipartite graph and a maximum matching are supplied. Starting from unmatched left vertices, alternate unmatched links to the right and matched links to the left. Report the minimum cover consisting of unreached left and reached right vertices.",
    format:"Read L R m k, then m pairs of left and right IDs, then k pairs specifying the matching. Print two space-separated bit strings in increasing ID order, left then right. Use 1 for a selected vertex.",
    constraints:"1 ≤ L,R ≤ 150. Each side is numbered from 0. There are m distinct links, 0 ≤ m ≤ 1000. The k matching pairs are valid and maximum.",
    input:"3 2 4 2\n0 0\n1 0\n2 0\n2 1\n0 0\n2 1\n",output:"001 10\n",
    hints:["Store a partner for each vertex, using −1 for unmatched vertices.","Every reached right vertex has a partner. Enqueue that partner once and invert the left marks when printing."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int edge[150][150], left[150], right[150];
int main(void) {
    int l, r, m, k, a[150], b[150], q[150], count = 0;
    if (scanf("%d%d%d%d", &l, &r, &m, &k) != 4) return 1;
    for (int i = 0; i < l; i++) a[i] = -1;
    for (int i = 0; i < r; i++) b[i] = -1;
    for (int i = 0; i < m+k; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        if (i < m) edge[u][v] = 1;
        else { a[u] = v; b[v] = u; }
    }
    for (int u = 0; u < l; u++) if (a[u] < 0) {
        left[u] = 1;
        q[count++] = u;
    }
    for (int i = 0; i < count; i++) {
        int u = q[i];
        for (int v = 0; v < r; v++) {
            if (!edge[u][v] || a[u] == v || right[v]) continue;
            right[v] = 1;
            left[b[v]] = 1;
            q[count++] = b[v];
        }
    }
    for (int i = 0; i < l; i++) putchar(left[i] ? '0' : '1');
    putchar(' ');
    for (int i = 0; i < r; i++) putchar(right[i] ? '1' : '0');
    putchar('\n');
    return 0;
}`,
    python:String.raw`import sys

it = iter(map(int, sys.stdin.read().split()))
l, r, m, k = next(it), next(it), next(it), next(it)
edge = [[False] * r for _ in range(l)]
for _ in range(m):
    u, v = next(it), next(it)
    edge[u][v] = True
a, b = [-1] * l, [-1] * r
for _ in range(k):
    u, v = next(it), next(it)
    a[u], b[v] = v, u
left = [v == -1 for v in a]
right = [False] * r
queue = [u for u in range(l) if left[u]]
for u in queue:
    for v in range(r):
        if edge[u][v] and a[u] != v and not right[v]:
            right[v] = left[b[v]] = True
            queue.append(b[v])
print(''.join('0' if x else '1' for x in left),
      ''.join('1' if x else '0' for x in right))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int l = in.nextInt(), r = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        boolean[][] edge = new boolean[l][r];
        int[] a = new int[l], b = new int[r];
        Arrays.fill(a, -1);
        Arrays.fill(b, -1);
        for (int i = 0; i < m+k; i++) {
            int u = in.nextInt(), v = in.nextInt();
            if (i < m) edge[u][v] = true;
            else { a[u] = v; b[v] = u; }
        }
        boolean[] left = new boolean[l], right = new boolean[r];
        Queue<Integer> q = new ArrayDeque<>();
        for (int u = 0; u < l; u++) if (a[u] < 0) {
            left[u] = true;
            q.add(u);
        }
        while (!q.isEmpty()) {
            int u = q.remove();
            for (int v = 0; v < r; v++) {
                if (!edge[u][v] || a[u] == v || right[v]) continue;
                right[v] = left[b[v]] = true;
                q.add(b[v]);
            }
        }
        StringBuilder s = new StringBuilder();
        for (boolean x : left) s.append(x ? '0' : '1');
        s.append(' ');
        for (boolean x : right) s.append(x ? '1' : '0');
        System.out.println(s);
    }
}`,
  },
}]);
