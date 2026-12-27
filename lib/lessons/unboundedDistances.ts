import { defineTopics } from "./define.ts";

export const unboundedDistances = defineTopics([{
  id:"unbounded-distances",stage:6,minutes:19,
  title:"Which distances are unbounded?",
  objective:"Classify each target as unreachable, finite or arbitrarily cheap when negative cycles are present.",
  prerequisites:"Bellman–Ford relaxation, directed reachability and queues.",
  analogy:"A travel loop pays a rebate on every lap. You can make a later trip as cheap as you like only if you can reach the loop and then leave it toward your destination.",
  explanation:"Relax all directed edges for n−1 rounds from town 0. A finite optimum has a simple path witness with at most n−1 edges. Scan the roads again without changing the distances. Whenever an edge from a reachable town still improves its destination, mark that destination. Spread the marks forward through outgoing edges.",
  invariant:"After n−1 rounds every finite optimum is settled. A remaining improvement therefore witnesses an unbounded destination. On a reachable negative cycle some edge must still improve, since summing the opposite inequalities would imply a nonnegative cycle weight. Forward traversal from those seeds reaches exactly the vertices that can benefit from arbitrarily many laps.",
  pseudocode:"d[0] = 0, others = infinity\nrepeat n−1 times:\n  relax roads from reachable sources\nfor each edge u → v costing w:\n  if d[u] finite and d[u]+w < d[v]: mark v\npropagate marks along outgoing edges\nprint -INF for marked towns, X for unreachable, otherwise d",
  time:"O(nm + n) for relaxation and one forward traversal",
  space:"O(n + m) for distances, edges, marks and queue",
  trace:[
    ["First arrivals · 0, 2, 3, 4, 5","Follow 0 → 1 → 2 → 3, then take the exit to 4. These are the first costs along that walk. Pin 4 to watch how a loop elsewhere affects it."],
    ["One lap · reduce the bill by two","The loop from 1 pays 1 + 1 − 4 = −2. After taking the return edge from 3, town 1 costs zero. Every further lap saves another two."],
    ["Cycle marked · follow its exits","After the relaxation rounds an improving edge remains on the loop. Its mark reaches towns 1, 2 and 3. The value at 4 still shows the first trip while we decide whether to propagate."],
    ["Final classes · only 0 is finite","The edge from 3 to 4 carries the mark outward. Take any number of laps before using this exit. No arrow leads back to 0, so its best cost stays zero."],
  ],
  misconception:"A negative cycle reachable from the source cannot lower every distance automatically. It needs a forward path to the particular target.",
  debug:"Never relax an edge from an infinite distance. Try a disconnected negative loop and check that its vertices remain unreachable.",
  fill:"Why does summing the settled edge inequalities around a negative cycle give a contradiction?",
  edgeCases:["A negative self-loop at the start marks every reachable town.","A disconnected cycle changes no reachable cost.","A zero-cost loop has no strict improvement."],
  revision:"Reverse the road from 3 to 4. Decide whether 4 is finite, unreachable or unbounded.",
  further:"Run a reverse traversal from one target to filter out cycles that cannot affect its answer.",
  quiz:{question:"An isolated negative cycle has an exit toward a reachable town, but the source cannot enter that cycle. Does this exit make the town unbounded?",answers:["Yes","No","Only for a negative exit"],correct:1,feedback:"A walk from the source cannot use that exit through the unreachable cycle."},
  practice:{
    title:"Classify every fare",
    description:"Starting at town 0, find the minimum walk cost to every town on a directed graph. Walks may revisit towns. Classify a town as unbounded if its cost can fall below every integer.",
    format:"Read n m followed by m directed roads u v w. Print n space-separated answers in ID order. Use X for unreachable, -INF for unbounded and the exact integer otherwise.",
    constraints:"1 ≤ n ≤ 150, 0 ≤ m ≤ 600. Towns are 0 through n−1. Weights are integers from −1000 through 1000. Parallel edges and loops are allowed.",
    input:"5 5\n0 1 2\n1 2 1\n2 3 1\n3 1 -4\n3 4 1\n",output:"0 -INF -INF -INF -INF\n",
    hints:["An edge that can still improve after n−1 passes supplies a seed. Ignore unreachable sources.","Start one queue with all seeds. Follow the original directions, regardless of the edge weights."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000000
static int a[600], b[600], w[600], head[150], link[600], bad[150];
int main(void) {
    int n, m, d[150], q[150], size = 0;
    if (scanf("%d%d",&n,&m) != 2) return 1;
    for (int i = 0; i < n; i++) { d[i] = INF; head[i] = -1; }
    d[0] = 0;
    for (int i = 0; i < m; i++) {
        if (scanf("%d%d%d",&a[i],&b[i],&w[i]) != 3) return 1;
        link[i] = head[a[i]];
        head[a[i]] = i;
    }
    for (int k = 1; k < n; k++)
        for (int i = 0; i < m; i++)
            if (d[a[i]] != INF && d[a[i]]+w[i] < d[b[i]])
                d[b[i]] = d[a[i]]+w[i];
    for (int i = 0; i < m; i++)
        if (d[a[i]] != INF && d[a[i]]+w[i] < d[b[i]] && !bad[b[i]]) {
            bad[b[i]] = 1;
            q[size++] = b[i];
        }
    for (int i = 0; i < size; i++)
        for (int e = head[q[i]]; e >= 0; e = link[e]) if (!bad[b[e]]) {
            bad[b[e]] = 1;
            q[size++] = b[e];
        }
    for (int i = 0; i < n; i++) {
        if (i) putchar(' ');
        if (bad[i]) printf("-INF");
        else if (d[i] == INF) printf("X");
        else printf("%d",d[i]);
    }
    putchar('\n');
    return 0;
}`,
    python:String.raw`n, m = map(int,input().split())
edges = [tuple(map(int,input().split())) for _ in range(m)]
out = [[] for _ in range(n)]
for u,v,w in edges:
    out[u].append(v)
inf = float('inf')
d = [0]+[inf]*(n-1)
for _ in range(n-1):
    for u,v,w in edges:
        d[v] = min(d[v], d[u]+w)
bad = {v for u,v,w in edges if d[u]+w < d[v]}
queue = list(bad)
for u in queue:
    for v in out[u]:
        if v not in bad:
            bad.add(v)
            queue.append(v)
print(*("-INF" if i in bad else "X" if x == inf else x
        for i,x in enumerate(d)))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), inf = 1000000000;
        List<List<Integer>> out = new ArrayList<>();
        for (int i = 0; i < n; i++) out.add(new ArrayList<>());
        int[][] edges = new int[m][3];
        for (int[] e : edges) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            e[2] = in.nextInt();
            out.get(e[0]).add(e[1]);
        }
        int[] d = new int[n];
        Arrays.fill(d,inf);
        d[0] = 0;
        for (int k = 1; k < n; k++)
            for (int[] e : edges) if (d[e[0]] != inf)
                d[e[1]] = Math.min(d[e[1]],d[e[0]]+e[2]);
        Queue<Integer> q = new ArrayDeque<>();
        boolean[] bad = new boolean[n];
        for (int[] e : edges) {
            int v = e[1];
            if (!bad[v] && d[e[0]] != inf && d[e[0]]+e[2] < d[v]) {
                bad[v] = true;
                q.add(v);
            }
        }
        while (!q.isEmpty())
            for (int v : out.get(q.remove())) if (!bad[v]) {
                bad[v] = true;
                q.add(v);
            }
        StringJoiner ans = new StringJoiner(" ");
        for (int i = 0; i < n; i++)
            ans.add(bad[i] ? "-INF" : d[i] == inf ? "X" : String.valueOf(d[i]));
        System.out.println(ans);
    }
}`,
  },
}]);
