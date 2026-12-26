import { defineTopics } from "./define.ts";

export const downhillRoutes = defineTopics([{
  id:"downhill-routes",stage:6,minutes:19,
  title:"Count routes that always get closer",
  objective:"Turn a weighted network into an acyclic order by measuring remaining distance to the destination.",
  prerequisites:"Dijkstra’s algorithm, DAG path counting and modular arithmetic.",
  analogy:"A hiker checks an estimate of remaining distance at every stop. Each new estimate must be smaller, even when the trail just taken was a detour.",
  explanation:"Run Dijkstra from the destination on the undirected roads. Allow a move u → v only when d[v] < d[u]. Count ways from each vertex to the goal in order of increasing settled distance. Set the goal count to one. Every other count sums the counts of strictly closer neighbors.",
  invariant:"A strict decrease prevents cycles. By the time Dijkstra settles u, every neighbor of smaller distance is final and has a complete count. Routes with different first moves form disjoint groups, so their counts add. Equal-distance vertices never depend on each other.",
  pseudocode:"dist[goal] = 0, ways[goal] = 1\nrepeat while a reachable vertex remains:\n  settle u of smallest remaining distance\n  for each neighbor v:\n    if dist[v] < dist[u]: add ways[v] to ways[u]\n    relax dist[v] through u\nreturn ways[0] modulo M",
  time:"O(n² + m) using a dense matrix and a linear minimum search",
  space:"O(n²) for the road matrix plus O(n) for distances and counts",
  trace:[
    ["Distances to 3 · 4, 3, 1, 0","Town 2 reaches 3 for one. Town 1 costs three via 2, cheaper than its direct road of five. Town 0 costs four via 1."],
    ["Start at the goal · one way","The empty route at 3 counts once. Town 2 has only one closer neighbor, so it inherits one route. The labels now show counts."],
    ["Process 1 · two choices","Both 2 and 3 are closer than 1. The direct edge costs five, but its endpoint has remaining distance zero. Pin 1 to see both options."],
    ["Process 0 · three ways","The first move can go to 1 for two continuations or to 2 for one. The routes cost four, six and seven. All three obey the strict decrease."],
  ],
  misconception:"Requiring d[u] = w + d[v] would count only shortest paths. Here a costly road is legal whenever its endpoint is closer.",
  debug:"Exclude equal distances even if the two vertices are connected. The output for an isolated start away from the goal is zero.",
  fill:"Why can two vertices settled at the same distance be processed in either order?",
  edgeCases:["A direct edge to the goal always qualifies.","An unreachable vertex contributes zero.","A single town has one empty route."],
  revision:"Change the cost of road 0–2 to two. Compare the new distances at 0 and 1 before recounting.",
  further:"Keep the same counting order but switch to a priority queue and adjacency lists for sparse graphs.",
  quiz:{question:"A town has remaining distance 6. A road costing 12 leads to distance 5. Is the move legal?",answers:["Yes","No","Only if the road costs one"],correct:0,feedback:"The remaining distance drops from six to five. The road itself may be expensive."},
  practice:{
    title:"Follow decreasing estimates",
    description:"For each town let d be its shortest distance to town n−1. Count routes from 0 to n−1 where every move strictly decreases d. Roads are undirected.",
    format:"Read n m and m roads u v w. Print the number of routes modulo 1000000007, or zero when unreachable. Count the empty route if the start is the goal.",
    constraints:"1 ≤ n ≤ 300, 0 ≤ m ≤ 1000, 1 ≤ w ≤ 10000. Vertices are 0 through n−1. No loops or repeated roads.",
    input:"4 5\n0 1 1\n0 2 6\n1 2 2\n1 3 5\n2 3 1\n",output:"3\n",
    hints:["Measure shortest distances from the destination.","At settlement, the counts of all strictly closer neighbors are ready. Sum those counts even for expensive edges."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 100000000
static int road[300][300], dist[300], done[300], ways[300];
int main(void) {
    int n, m;
    if (scanf("%d%d",&n,&m) != 2) return 1;
    while (m--) {
        int a, b, w;
        if (scanf("%d%d%d",&a,&b,&w) != 3) return 1;
        road[a][b] = road[b][a] = w;
    }
    for (int i = 0; i < n; i++) dist[i] = INF;
    dist[n-1] = 0;
    ways[n-1] = 1;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && (u < 0 || dist[i] < dist[u])) u = i;
        if (u < 0 || dist[u] == INF) break;
        done[u] = 1;
        for (int v = 0; v < n; v++) if (road[u][v]) {
            if (dist[v] < dist[u]) ways[u] = (ways[u]+ways[v])%1000000007;
            int via = dist[u]+road[u][v];
            if (via < dist[v]) dist[v] = via;
        }
    }
    printf("%d\n",ways[0]);
    return 0;
}`,
    python:String.raw`n, m = map(int, input().split())
road = [[0]*n for _ in range(n)]
for _ in range(m):
    a, b, w = map(int, input().split())
    road[a][b] = road[b][a] = w
dist = [float('inf')]*n
ways = [0]*n
dist[-1], ways[-1] = 0, 1
unseen = set(range(n))
while unseen:
    u = min(unseen, key=dist.__getitem__)
    if dist[u] == float('inf'):
        break
    unseen.remove(u)
    for v, w in enumerate(road[u]):
        if w == 0:
            continue
        if dist[v] < dist[u]:
            ways[u] = (ways[u]+ways[v]) % 1000000007
        dist[v] = min(dist[v],dist[u]+w)
print(ways[0])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), inf = 100000000;
        int[][] road = new int[n][n];
        while (m-- > 0) {
            int a = in.nextInt(), b = in.nextInt();
            road[a][b] = road[b][a] = in.nextInt();
        }
        int[] dist = new int[n], ways = new int[n];
        boolean[] done = new boolean[n];
        Arrays.fill(dist,inf);
        dist[n-1] = 0;
        ways[n-1] = 1;
        for (int step = 0; step < n; step++) {
            int u = -1;
            for (int i = 0; i < n; i++)
                if (!done[i] && (u < 0 || dist[i] < dist[u])) u = i;
            if (u < 0 || dist[u] == inf) break;
            done[u] = true;
            for (int v = 0; v < n; v++) if (road[u][v] != 0) {
                if (dist[v] < dist[u]) ways[u] = (ways[u]+ways[v])%1000000007;
                dist[v] = Math.min(dist[v],dist[u]+road[u][v]);
            }
        }
        System.out.println(ways[0]);
    }
}`,
  },
}]);
