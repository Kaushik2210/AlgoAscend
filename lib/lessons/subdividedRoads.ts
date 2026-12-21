import { defineTopics } from "./define.ts";

export const subdividedRoads = defineTopics([{
  id:"subdivided-roads",stage:14,minutes:30,
  title:"Coding mock: Count stops on subdivided roads",
  objective:"Count reachable towns and intermediate stops without expanding long roads into chains of vertices.",
  prerequisites:"Dijkstra’s algorithm, undirected roads and shortest distances.",
  analogy:"Explorers leave the same depot and can approach a tunnel from either end. If their explored stretches overlap, the lamps they both passed still count only once.",
  explanation:"A road with c intermediate stops takes c+1 moves to cross. Use that length in Dijkstra on just the original towns. Count towns within the budget. At each endpoint, the remaining moves can cover a prefix of its road. Add both endpoints’ remaining moves and cap at c to count distinct stops. Each stop only needs to be reachable on some trip.",
  invariant:"To reach an interior stop, the final entry onto its road must come from one of its two endpoints. The shortest approach to an endpoint leaves the most moves. The two reachable prefixes cover exactly the smaller of c and their combined lengths. Road interiors are disjoint, so adding those counts to the reachable towns counts each location once.",
  pseudocode:"find distances d from 0 using length c + 1\nanswer = count of towns with d ≤ budget\nfor each road (u,v,c):\n  left = max(0, budget − d[u])\n  right = max(0, budget − d[v])\n  add min(c, left + right) to answer\nreturn answer",
  time:"O(n × (n + m)) using linear minimum selection and road scans",
  space:"O(n + m) for original towns and roads, independent of the number of stops",
  trace:[
    ["Four moves · start at town 0","Edge labels count intermediate stops. Road 0–1 has one stop and takes two moves. Road 0–2 has no stops and takes one move."],
    ["Town distances · 0, 2, 1","All three towns fit the budget. Add the single stop on 0–1. Four locations are accounted for before examining the bottom road."],
    ["Road 1–2 · approach from both ends","From town 1 there are two moves left. From town 2 there are three. On this road the stops in order are A, B, C. The first approach reaches A and B. The other reaches C, B and A."],
    ["Three towns plus four stops · 7","Only three distinct stops lie on 1–2. Count A and B once each even though either approach reaches them. The total is 3 + 1 + 3 = 7."],
  ],
  misconception:"The number printed on a road counts its internal stops. Crossing the entire road takes one more move.",
  debug:"Try a single road containing ten stops with a budget of two. The far town is unreachable, but the first two stops and the depot still count.",
  fill:"Why must an endpoint beyond the budget contribute zero remaining moves?",
  edgeCases:["Budget zero reaches just the depot.","Parallel roads have separate interiors.","Disconnected roads with neither endpoint reachable add nothing."],
  revision:"Reduce the example budget to two and identify exactly which stop on road 1–2 remains reachable.",
  further:"Replace full scans with adjacency lists and a priority queue for sparse networks.",
  quiz:{question:"A road has four interior stops. The two endpoint budgets are 3 and 2. How many distinct interior stops count?",answers:["5","4","3"],correct:1,feedback:"The explored stretches overlap at one stop. All four distinct interior stops are reachable."},
  practice:{
    title:"Count reachable locations",
    description:"Start at town 0. An undirected road with c intermediate stops forms a chain of c+1 unit moves. Each road has its own stops. Count all towns and stops individually reachable within B moves, including town 0. Different locations may use different trips.",
    format:"Read n m B followed by m rows u v c. Print the number of reachable locations.",
    constraints:"1 ≤ n ≤ 150, 0 ≤ m ≤ 600, 0 ≤ B,c ≤ 1000000. Town IDs are 0 to n−1. Endpoints differ. Parallel roads are allowed.",
    input:"3 3 4\n0 1 1\n0 2 0\n1 2 3\n",output:"7\n",
    hints:["Use c+1 as the travel length between original endpoints.","Count interior stops separately. Clip negative budgets to zero and clip the two-sided sum to c."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000000
static int a[600], b[600], stops[600], done[150], d[150];
int main(void) {
    int n, m, budget;
    if (scanf("%d%d%d", &n, &m, &budget) != 3) return 1;
    for (int i = 0; i < m; i++)
        if (scanf("%d%d%d", &a[i], &b[i], &stops[i]) != 3) return 1;
    for (int i = 1; i < n; i++) d[i] = INF;
    for (int i = 0; i < n; i++) {
        int u = -1;
        for (int v = 0; v < n; v++)
            if (!done[v] && (u < 0 || d[v] < d[u])) u = v;
        if (d[u] > budget) break;
        done[u] = 1;
        for (int j = 0; j < m; j++) {
            if (a[j] != u && b[j] != u) continue;
            int v = a[j] == u ? b[j] : a[j];
            int distance = d[u] + stops[j] + 1;
            if (distance < d[v]) d[v] = distance;
        }
    }
    int answer = 0;
    for (int i = 0; i < n; i++) answer += d[i] <= budget;
    for (int i = 0; i < m; i++) {
        int x = budget - d[a[i]], y = budget - d[b[i]];
        int count = (x > 0 ? x : 0) + (y > 0 ? y : 0);
        answer += count < stops[i] ? count : stops[i];
    }
    printf("%d\n", answer);
    return 0;
}`,
    python:String.raw`import sys

it = iter(map(int, sys.stdin.read().split()))
n, m, budget = next(it), next(it), next(it)
roads = [(next(it), next(it), next(it)) for _ in range(m)]
d = [0] + [float('inf')] * (n-1)
todo = set(range(n))
while todo:
    u = min(todo, key=lambda v: d[v])
    if d[u] > budget:
        break
    todo.remove(u)
    for a, b, c in roads:
        if u in (a, b):
            v = b if u == a else a
            d[v] = min(d[v], d[u] + c + 1)
answer = sum(x <= budget for x in d)
for a, b, c in roads:
    left = max(0, budget - d[a])
    right = max(0, budget - d[b])
    answer += min(c, left + right)
print(answer)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), budget = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] e : roads) for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        int[] d = new int[n];
        Arrays.fill(d, 1000000000);
        d[0] = 0;
        boolean[] done = new boolean[n];
        for (int i = 0; i < n; i++) {
            int u = -1;
            for (int v = 0; v < n; v++)
                if (!done[v] && (u < 0 || d[v] < d[u])) u = v;
            if (d[u] > budget) break;
            done[u] = true;
            for (int[] e : roads) {
                if (e[0] != u && e[1] != u) continue;
                int v = e[0] == u ? e[1] : e[0];
                d[v] = Math.min(d[v], d[u]+e[2]+1);
            }
        }
        int answer = 0;
        for (int x : d) if (x <= budget) answer++;
        for (int[] e : roads) {
            int left = Math.max(0, budget-d[e[0]]);
            int right = Math.max(0, budget-d[e[1]]);
            answer += Math.min(e[2], left+right);
        }
        System.out.println(answer);
    }
}`,
  },
}]);
