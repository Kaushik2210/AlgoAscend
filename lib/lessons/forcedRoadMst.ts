import { defineTopics } from "./define.ts";

export const forcedRoadMst = defineTopics([{
  id:"forced-road-mst",stage:14,minutes:30,
  title:"Coding mock: Require each road",
  objective:"Price a minimum spanning tree for every possible required road using one Kruskal sweep.",
  prerequisites:"Kruskal’s algorithm, spanning trees and the cycle exchange argument.",
  analogy:"A council proposes one mandatory road at a time. Adding a proposal to a finished network creates a loop, letting you retire one expensive road on that loop.",
  explanation:"Run Kruskal to get total cost T. When a selected edge of weight w joins two components, record w for every pair split between them. These pairs become connected for the first time, and w is the largest weight on their tree path. For an input edge (u,v,c), the required tree costs T + c − peak[u][v]. Keep the original input order.",
  invariant:"Adding a required edge to the tree lets us drop a maximum-weight edge on its old path. Conversely, delete the required edge from any feasible tree. Some edge of the old path crosses that cut and costs at most peak[u][v]. Reconnecting with it cannot beat T. The two bounds agree, including when the required road was already selected.",
  pseudocode:"sort roads by weight, keeping input order separately\nfor each (a,b,w) joining distinct groups:\n  add w to T\n  for every x in group A and y in group B:\n    peak[x][y] = peak[y][x] = w\n  merge the two groups\nfor each original (u,v,c): output T + c − peak[u][v]",
  time:"O(m log m + n²) with sorting, n−1 linear group scans and one assignment per vertex pair",
  space:"O(n² + m) for pair peaks and roads",
  trace:[
    ["Kruskal · accept 1 and 2","Take road 2–3 costing one and road 0–1 costing two. There are two components with combined cost three."],
    ["Connect the groups · total 7","Road 1–2 costs four. The two components join, so every cross-group pair gets peak four. The three chosen roads form a minimum tree."],
    ["Require 3–0 · add 7","Temporarily include the proposed road. Along the old path 0–1–2–3, the weights are two, four and one. Pin 1 to identify the most expensive replaceable road."],
    ["Replace 1–2 · cost 10","Drop four from the temporary total of fourteen. The first three roads already belong to the original tree, so the four independent answers are 7, 7, 7 and 10."],
  ],
  misconception:"The largest edge in the entire tree may be on a different branch. Only an edge on the cycle can be exchanged.",
  debug:"Every originally selected edge must give T. An unselected edge tied with its path maximum also gives T.",
  fill:"Why does each unordered pair receive a peak value exactly once?",
  edgeCases:["Equal weights may give several optimal trees.","Parallel roads have separate answers.","A graph that is already a tree has the same answer for every edge."],
  revision:"Change the proposed road’s cost from seven to four. Compare all four answers.",
  further:"For larger networks, replace the quadratic matrix with maximum-edge queries using binary lifting.",
  quiz:{question:"A minimum tree costs 18. The required road costs 8 and its path maximum is 5. What is the new total?",answers:["26","21","13"],correct:1,feedback:"Add eight and recover five by removing the heaviest edge on the cycle."},
  practice:{
    title:"Require each road",
    description:"For each input road independently, find the minimum cost of a spanning tree that includes that particular road. The undirected network is connected.",
    format:"Read n m followed by m roads u v w. Print m space-separated costs in input order.",
    constraints:"2 ≤ n ≤ 200, n−1 ≤ m ≤ 500, 0 ≤ w ≤ 10000. Town IDs are 0 through n−1. Endpoints differ. Parallel roads are allowed.",
    input:"4 4\n0 1 2\n1 2 4\n2 3 1\n3 0 7\n",output:"7 7 7 10\n",
    hints:["Add the required road to a minimum tree and look at the cycle.","At each successful Kruskal merge, every cross-group pair acquires the same path maximum."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <stdlib.h>
typedef struct { int u, v, w; } Road;
static int peak[200][200];
static int byCost(const void *x, const void *y) {
    return ((const Road *)x)->w - ((const Road *)y)->w;
}
int main(void) {
    int n, m, group[200], left[200], right[200], total = 0;
    Road roads[500], sorted[500];
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; i++) group[i] = i;
    for (int i = 0; i < m; i++) {
        if (scanf("%d%d%d",&roads[i].u,&roads[i].v,&roads[i].w) != 3) return 1;
        sorted[i] = roads[i];
    }
    qsort(sorted,m,sizeof(Road),byCost);
    for (int i = 0; i < m; i++) {
        Road e = sorted[i];
        int a = group[e.u], b = group[e.v];
        if (a == b) continue;
        total += e.w;
        int l = 0, r = 0;
        for (int v = 0; v < n; v++) {
            if (group[v] == a) left[l++] = v;
            if (group[v] == b) right[r++] = v;
        }
        for (int j = 0; j < l; j++) {
            int u = left[j];
            for (int k = 0; k < r; k++) {
                int v = right[k];
                peak[u][v] = peak[v][u] = e.w;
            }
            group[u] = b;
        }
    }
    for (int i = 0; i < m; i++) {
        Road e = roads[i];
        printf("%d%c",total+e.w-peak[e.u][e.v], i == m-1 ? '\n' : ' ');
    }
    return 0;
}`,
    python:String.raw`n, m = map(int, input().split())
roads = [tuple(map(int, input().split())) for _ in range(m)]
group = list(range(n))
peak = [[0]*n for _ in range(n)]
total = 0
for u, v, w in sorted(roads, key=lambda e: e[2]):
    a, b = group[u], group[v]
    if a == b:
        continue
    total += w
    left = [i for i in range(n) if group[i] == a]
    right = [i for i in range(n) if group[i] == b]
    for x in left:
        for y in right:
            peak[x][y] = peak[y][x] = w
        group[x] = b
print(*(total+w-peak[u][v] for u,v,w in roads))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), total = 0;
        int[][] roads = new int[m][3], peak = new int[n][n];
        for (int[] e : roads)
            for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        int[][] sorted = roads.clone();
        Arrays.sort(sorted, Comparator.comparingInt(e -> e[2]));
        int[] group = new int[n];
        for (int i = 0; i < n; i++) group[i] = i;
        for (int[] e : sorted) {
            int a = group[e[0]], b = group[e[1]];
            if (a == b) continue;
            total += e[2];
            List<Integer> left = new ArrayList<>(), right = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                if (group[i] == a) left.add(i);
                if (group[i] == b) right.add(i);
            }
            for (int x : left) {
                for (int y : right) peak[x][y] = peak[y][x] = e[2];
                group[x] = b;
            }
        }
        StringJoiner out = new StringJoiner(" ");
        for (int[] e : roads) out.add(String.valueOf(total+e[2]-peak[e[0]][e[1]]));
        System.out.println(out);
    }
}`,
  },
}]);
