import { defineTopics } from "./define.ts";

export const shortestEdges = defineTopics([{
  id:"shortest-route-edges",stage:6,minutes:19,
  title:"Find every edge on a shortest route",
  objective:"Identify all directed roads used by at least one cheapest trip, including ties and parallel roads.",
  prerequisites:"Dijkstra’s algorithm, directed graphs and reversing edges.",
  analogy:"A transit planner wants to mark every road a cost-conscious driver might use. A single set of turn-by-turn directions hides equally cheap alternatives.",
  explanation:"Run Dijkstra from the start for prefix distances. Reverse every arrow and run it from the goal for suffix distances. For an original arrow u → v with price w, add prefix[u], w and suffix[v]. Mark this arrow exactly when all parts exist and the sum equals the cheapest full trip. The programs scan the edge list for each settled vertex so parallel roads keep their own IDs.",
  invariant:"Every route using an edge costs at least its cheapest prefix plus the edge plus its cheapest suffix. Joining those pieces attains that bound as a walk. If the bound equals the optimum, a repeated vertex would give a strictly positive cycle we could remove to improve the optimum. The walk is therefore a shortest path.",
  pseudocode:"a = Dijkstra from 0\nb = Dijkstra from n−1 using reversed roads\nfor each original edge (u,v,w):\n  mark if a[u], b[v] and a[n−1] are finite\n       and a[u] + w + b[v] == a[n−1]",
  time:"O(n × (n + m)) for two runs with linear minimum selection and full edge scans",
  space:"O(n + m) for the roads and distance arrays",
  trace:[
    ["Two branches · goal 3","The upper branch costs 1 + 3. The lower branch costs 2 + 2. A cross road from 1 to 2 costs two. Pin vertex 2 to follow its distance."],
    ["Forward costs · 0, 1, 2, 4","Reaching 2 directly costs two. Going through 1 would cost three. Both branches reach 3 for four, our comparison target."],
    ["Return costs · 4, 3, 2, 0","The arrows now point backward. From 3 we reach 2 for two, so the original suffix from 2 costs two. For the original cross road use the forward price of one to reach 1."],
    ["Four marked roads · 11110","Restore the arrows. Each outer road can participate in a trip costing four. Using the cross road would cost 1 + 2 + 2 = 5. Its final digit is zero."],
  ],
  misconception:"Following a single predecessor chain after Dijkstra loses ties. Test every road independently.",
  debug:"Use two identical arrows between the same towns. Both should be marked if either can appear on an optimal route.",
  fill:"Why does a search starting at the destination need the reversed graph?",
  edgeCases:["An unreachable goal gives all zeroes.","Equal parallel roads keep distinct output digits.","A cheap prefix alone gives no guarantee about the remaining cost."],
  revision:"Lower the cross road price to one. Decide how many shortest routes now exist and which digits change.",
  further:"Keep just the marked roads. Use increasing forward distance as a topological order to count optimal paths.",
  quiz:{question:"The best trip costs 10. An edge costs 3, its cheapest prefix costs 2 and its suffix costs 5. Which digit does it get?",answers:["0","1","It depends on ties"],correct:1,feedback:"The total is 10. Even if a different route ties, this road participates in an optimum."},
  practice:{
    title:"Mark the fastest roads",
    description:"For each directed road, decide whether some minimum-cost path from vertex 0 to vertex n−1 uses it. Keep roads in input order. If no path exists, mark every road zero.",
    format:"Read n m followed by m triples u v w for a road from u to v of cost w. Print one string of m digits, using 1 for a qualifying road and 0 otherwise.",
    constraints:"2 ≤ n ≤ 150, 1 ≤ m ≤ 600, 0 ≤ u,v < n, 1 ≤ w ≤ 10000. Parallel roads are allowed.",
    input:"4 5\n0 1 1\n1 3 3\n0 2 2\n2 3 2\n1 2 2\n",output:"11110\n",
    hints:["Find the cost to finish from every vertex in a single reversed search.","Compare the best complete trip through each original road against the global optimum."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 100000000
static int n, m, a[600], b[600], w[600];
static void distances(int start, int reverse, int d[]) {
    int done[150] = {0};
    for (int i = 0; i < n; i++) d[i] = INF;
    d[start] = 0;
    for (int i = 0; i < n; i++) {
        int u = -1;
        for (int j = 0; j < n; j++)
            if (!done[j] && (u < 0 || d[j] < d[u])) u = j;
        if (d[u] == INF) break;
        done[u] = 1;
        for (int e = 0; e < m; e++) {
            int from = reverse ? b[e] : a[e];
            int v = reverse ? a[e] : b[e];
            if (from == u && d[u]+w[e] < d[v]) d[v] = d[u]+w[e];
        }
    }
}
int main(void) {
    int prefix[150], suffix[150];
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int e = 0; e < m; e++)
        if (scanf("%d%d%d", &a[e], &b[e], &w[e]) != 3) return 1;
    distances(0, 0, prefix);
    distances(n-1, 1, suffix);
    int best = prefix[n-1];
    for (int e = 0; e < m; e++)
        putchar(best < INF && prefix[a[e]]+w[e]+suffix[b[e]] == best ? '1' : '0');
    putchar('\n');
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
roads = [(next(data), next(data), next(data)) for _ in range(m)]

def distances(start, edges):
    d = [float('inf')] * n
    d[start] = 0
    left = set(range(n))
    while left:
        u = min(left, key=lambda x: d[x])
        if d[u] == float('inf'):
            break
        left.remove(u)
        for a, b, w in edges:
            if a == u:
                d[b] = min(d[b], d[a]+w)
    return d

prefix = distances(0, roads)
suffix = distances(n-1, [(v, u, w) for u, v, w in roads])
best = prefix[-1]
print(''.join('1' if best < float('inf') and prefix[u]+w+suffix[v] == best
              else '0' for u, v, w in roads))`,
    java:String.raw`import java.util.*;

public class Main {
    static final int INF = 100000000;
    static int[] distances(int n, int[][] roads, int start, boolean reverse) {
        boolean[] done = new boolean[n];
        int[] d = new int[n];
        Arrays.fill(d, INF);
        d[start] = 0;
        for (int i = 0; i < n; i++) {
            int u = -1;
            for (int j = 0; j < n; j++)
                if (!done[j] && (u < 0 || d[j] < d[u])) u = j;
            if (d[u] == INF) break;
            done[u] = true;
            for (int[] e : roads) {
                int from = reverse ? e[1] : e[0], v = reverse ? e[0] : e[1];
                if (from == u) d[v] = Math.min(d[v], d[u]+e[2]);
            }
        }
        return d;
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] e : roads) for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        int[] a = distances(n, roads, 0, false), b = distances(n, roads, n-1, true);
        StringBuilder bits = new StringBuilder();
        for (int[] e : roads)
            bits.append(a[n-1] < INF && a[e[0]]+e[2]+b[e[1]] == a[n-1] ? '1' : '0');
        System.out.println(bits);
    }
}`,
  },
}]);
