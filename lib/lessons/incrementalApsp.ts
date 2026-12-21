import { defineTopics } from "./define.ts";

export const incrementalApsp = defineTopics([{
  id:"incremental-apsp",stage:6,minutes:19,
  title:"All-pairs shortest paths after road insertions",
  objective:"Update a shortest-path matrix in quadratic time when one directed road opens.",
  prerequisites:"Floyd–Warshall, directed paths and unreachable distances.",
  analogy:"A new express lane changes many trips. Look up the drive to its entrance and the drive from its exit, then add the toll.",
  explanation:"First compute every old distance with Floyd–Warshall. For a new edge a → b costing w, save column a and row b. For every start s and destination t, compare the old cost with d[s][a] + w + d[b][t]. Save the cheaper result. The next insertion starts from this updated matrix.",
  invariant:"Nonnegative costs let us drop cycles from a shortest walk. A simple path either skips the new edge or uses it once. In the latter case its prefix and suffix use old roads, so replacing either by its old shortest path gives the best walk through the new edge. Both candidates are attainable whenever their parts are finite.",
  pseudocode:"d = FloydWarshall(initial roads)\nfor each new (a,b,w):\n  enter = copy column a, leave = copy row b\n  for every pair s,t with finite parts:\n    d[s][t] = min(d[s][t], enter[s] + w + leave[t])\n  answer the query from d",
  time:"O(n³ + m + qn²) for m original roads and q updates",
  space:"O(n²) for the matrix and two linear snapshots",
  trace:[
    ["Old route · 0 → 2 → 3 costs 8","From 0, the upper route costs 2 + 7 = 9. The lower route costs 6 + 2 = 8. Pin 3 to watch its distance."],
    ["Insert 1 → 2 · cost 1","Save the old costs to 1 and from 2. The new road lets a trip starting at 0 reach 2 for 2 + 1 = 3."],
    ["Exit leg · 2 → 3 costs 2","The prefix to 1 costs two, and the shortcut costs one. The old suffix from 2 still costs two. Vertex 3 shows its old answer until we compare."],
    ["Updated route · 0 → 1 → 2 → 3 costs 5","The new route costs 2 + 1 + 2 = 5, beating eight. The update also changes 1 → 3 from seven to three. The next query can use either improvement."],
  ],
  misconception:"Updating only the endpoints misses better trips that begin before the entrance or continue beyond the exit.",
  debug:"Preserve the cheapest parallel road. Map unreachable distances to −1 only when printing.",
  fill:"What property lets a shortest route use the new road at most once?",
  edgeCases:["A more expensive parallel road changes nothing.","A zero-cost link may connect two components.","A town reaches itself at cost zero."],
  revision:"Raise the shortcut toll to four. Which two routes from 0 to 3 now tie?",
  further:"Adapt the update to an undirected road by considering both orientations with the same original matrix.",
  quiz:{question:"The prefix costs 4, the insertion costs 2 and the suffix costs 3. The old route costs 8. What stays in the matrix?",answers:["9","8","6"],correct:1,feedback:"The new walk costs nine. The cheaper original route remains available."},
  practice:{
    title:"Answer after each opening",
    description:"Each update adds a permanent directed road. Immediately afterward report the minimum cost from the requested start to the requested destination.",
    format:"Read n m q, then m roads a b w and q updates a b w s t. After inserting a → b at cost w, print the distance from s to t on its own line, or −1 if unreachable.",
    constraints:"2 ≤ n ≤ 80, 0 ≤ m ≤ 500, 1 ≤ q ≤ 80, 0 ≤ w ≤ 10000. Town IDs are 0 through n−1. Parallel roads are allowed.",
    input:"4 4 1\n0 1 2\n1 3 7\n0 2 6\n2 3 2\n1 2 1 0 3\n",output:"5\n",
    hints:["Initialize the diagonal to zero and take the minimum over parallel roads.","Split a candidate route immediately before and after the new edge."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 100000000
static int d[80][80], n;
static void relax(int a, int b, int w) {
    int enter[80], leave[80];
    for (int i = 0; i < n; i++) {
        enter[i] = d[i][a];
        leave[i] = d[b][i];
    }
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            int via = enter[i]+w+leave[j];
            if (via < d[i][j]) d[i][j] = via;
        }
}
int main(void) {
    int m, q, a, b, w, s, t;
    if (scanf("%d%d%d", &n, &m, &q) != 3) return 1;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) d[i][j] = i == j ? 0 : INF;
    while (m--) {
        if (scanf("%d%d%d", &a, &b, &w) != 3) return 1;
        if (w < d[a][b]) d[a][b] = w;
    }
    for (int k = 0; k < n; k++) relax(k, k, 0);
    while (q--) {
        if (scanf("%d%d%d%d%d", &a, &b, &w, &s, &t) != 5) return 1;
        relax(a, b, w);
        printf("%d\n", d[s][t] == INF ? -1 : d[s][t]);
    }
    return 0;
}`,
    python:String.raw`import sys

tokens = (int(x) for line in sys.stdin for x in line.split())
n, m, q = next(tokens), next(tokens), next(tokens)
inf = float('inf')
d = [[0 if i == j else inf for j in range(n)] for i in range(n)]
for _ in range(m):
    a, b, w = next(tokens), next(tokens), next(tokens)
    d[a][b] = min(d[a][b], w)

def relax(a, b, w):
    enter = [row[a] for row in d]
    leave = d[b][:]
    for i in range(n):
        for j in range(n):
            d[i][j] = min(d[i][j], enter[i]+w+leave[j])

for k in range(n):
    relax(k, k, 0)
for _ in range(q):
    a, b, w, s, t = (next(tokens) for _ in range(5))
    relax(a, b, w)
    print(-1 if d[s][t] == inf else d[s][t])`,
    java:String.raw`import java.util.*;

public class Main {
    static int[][] d;
    static void relax(int a, int b, int w) {
        int n = d.length;
        int[] enter = new int[n], leave = d[b].clone();
        for (int i = 0; i < n; i++) enter[i] = d[i][a];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                d[i][j] = Math.min(d[i][j], enter[i]+w+leave[j]);
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int inf = 100000000;
        d = new int[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(d[i], inf);
            d[i][i] = 0;
        }
        while (m-- > 0) {
            int a = in.nextInt(), b = in.nextInt();
            d[a][b] = Math.min(d[a][b], in.nextInt());
        }
        for (int k = 0; k < n; k++) relax(k, k, 0);
        while (q-- > 0) {
            relax(in.nextInt(), in.nextInt(), in.nextInt());
            int cost = d[in.nextInt()][in.nextInt()];
            System.out.println(cost == inf ? -1 : cost);
        }
    }
}`,
  },
}]);
