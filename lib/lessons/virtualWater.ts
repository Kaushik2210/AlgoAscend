import { defineTopics } from "./define.ts";

export const virtualWater = defineTopics([{
  id:"virtual-source-mst",stage:6,minutes:17,
  title:"Virtual sources and minimum spanning trees",
  objective:"Turn a choice between building a well and sharing a pipe into a single minimum spanning tree.",
  prerequisites:"Undirected weighted graphs, cuts and Prim’s algorithm.",
  analogy:"Imagine a reservoir called S. Buying a connection from S to a town means paying for a well in that town. Roads between towns still represent pipes.",
  explanation:"Add one virtual vertex S. Connect S to each town with an edge priced at that town’s well cost. A town gets water exactly when some path links it to S. Start Prim’s algorithm at S by initializing each town’s cheapest connection to its own well price. Each new town can lower the price for its neighbors through pipes. A well can still win later, even after one well has been built.",
  invariant:"Every valid plan connects the augmented graph. With nonnegative costs we can remove cycles without increasing its cost. Every spanning tree yields a valid plan because each town has a path to S through a purchased well. The lightest edge crossing from the current tree to an outside town is safe by the cut property.",
  pseudocode:"best[i] = well price at town i\ntotal = 0\nrepeat n times:\n  choose unused town u minimizing best[u]\n  add best[u] to total and mark u used\n  for every remaining town v:\n    best[v] = min(best[v], pipe[u][v])\nreturn total",
  time:"O(n² + m) with a dense pipe matrix",
  space:"O(n²) for the cheapest direct pipe between each pair",
  trace:[
    ["S is connected · offers [5, 4, 6]","The three edges from S are possible wells. The two horizontal edges are pipes. Only S belongs to the tree so far."],
    ["Build the well at 2 · total 4","The edge S–2 is the cheapest initial purchase. Towns 1 and 3 can now compare their original offers with pipes from 2."],
    ["Buy pipe 2–1 · total 4 + 1 = 5","Connecting 1 through 2 costs just 1. Both towns now draw from the same well."],
    ["Buy pipe 2–3 · total 5 + 2 = 7","A second pipe reaches 3. The three selected edges supply every town for 7 instead of the 15 needed for three separate wells."],
  ],
  misconception:"Forcing exactly one well can be expensive or impossible. A spanning tree may use several edges incident on S.",
  debug:"Try two wells costing 2 and 3 with a pipe costing 10. Both edges from S should win.",
  fill:"What purchase corresponds to a tree edge that touches S?",
  edgeCases:["With no pipes, buy every well.","Keep the cheaper of parallel pipes.","A zero-cost pipe is a valid offer."],
  revision:"Translate a plan to a connected graph and a spanning tree back to a plan. Explain why both translations preserve the minimum cost.",
  further:"Track which edge supplied each minimum so you can print the well locations and pipe choices.",
  quiz:{question:"Two towns have wells costing 2 and 3. Their only pipe costs 10. How much should you pay?",answers:["12","5","2"],correct:1,feedback:"Two wells cost 5 and supply both towns. The virtual source can have several selected edges."},
  practice:{
    title:"Water for every town",
    description:"Towns 1 through n each need water. You may buy a well in any town and any number of undirected pipes. A town is supplied if it has a well or can reach one through purchased pipes. Minimize the total price.",
    format:"Read n and m, then n well prices, then m triples u v cost for possible pipes. Print one integer, the minimum price.",
    constraints:"1 ≤ n ≤ 200, 0 ≤ m ≤ 400, 1 ≤ u, v ≤ n, u ≠ v. All prices are integers from 0 to 10⁶. Parallel pipes are allowed.",
    input:"3 2\n5 4 6\n1 2 1\n2 3 2\n",output:"7\n",
    hints:["How could buying a well become an ordinary edge choice?","Start with every well price available, then let each connected town improve its neighbors’ offers."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int pipeCost[201][201];

int main(void) {
    int n, m, best[201], used[201] = {0}, total = 0;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 1; i <= n; i++) {
        if (scanf("%d", &best[i]) != 1) return 1;
        for (int j = 1; j <= n; j++) pipeCost[i][j] = 1000001;
    }
    for (int i = 0; i < m; i++) {
        int u, v, w;
        if (scanf("%d%d%d", &u, &v, &w) != 3) return 1;
        if (w < pipeCost[u][v]) pipeCost[u][v] = pipeCost[v][u] = w;
    }
    for (int step = 0; step < n; step++) {
        int u = 0;
        for (int i = 1; i <= n; i++)
            if (!used[i] && (u == 0 || best[i] < best[u])) u = i;
        used[u] = 1;
        total += best[u];
        for (int v = 1; v <= n; v++)
            if (!used[v] && pipeCost[u][v] < best[v]) best[v] = pipeCost[u][v];
    }
    printf("%d\n", total);
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(data), next(data)
best = [0] + [next(data) for _ in range(n)]
pipe = [[float("inf")] * (n + 1) for _ in range(n + 1)]
for _ in range(m):
    u, v, w = next(data), next(data), next(data)
    pipe[u][v] = pipe[v][u] = min(pipe[u][v], w)

left = set(range(1, n + 1))
total = 0
while left:
    u = min(left, key=best.__getitem__)
    left.remove(u)
    total += best[u]
    for v in left:
        best[v] = min(best[v], pipe[u][v])
print(total)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[] best = new int[n + 1];
        boolean[] used = new boolean[n + 1];
        int[][] pipe = new int[n + 1][n + 1];
        for (int i = 1; i <= n; i++) {
            best[i] = in.nextInt();
            Arrays.fill(pipe[i], Integer.MAX_VALUE);
        }
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt(), w = in.nextInt();
            pipe[u][v] = pipe[v][u] = Math.min(pipe[u][v], w);
        }
        int total = 0;
        for (int step = 0; step < n; step++) {
            int u = 0;
            for (int i = 1; i <= n; i++)
                if (!used[i] && (u == 0 || best[i] < best[u])) u = i;
            used[u] = true;
            total += best[u];
            for (int v = 1; v <= n; v++)
                if (!used[v]) best[v] = Math.min(best[v], pipe[u][v]);
        }
        System.out.println(total);
    }
}`,
  },
}]);
