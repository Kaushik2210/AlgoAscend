import { defineTopics } from "./define.ts";

export const jumpTolls = defineTopics([{
  id:"jump-tolls",stage:6,minutes:19,
  title:"Binary lifting with accumulated tolls",
  objective:"Report both the destination and total cost of up to a trillion moves on a functional graph.",
  prerequisites:"Functional graphs, powers of two and binary representation.",
  analogy:"A travel pass records where a trip ends and what it costs. To join two passes, look up the second one at the station where the first ends.",
  explanation:"Store two facts for each starting town and block of 2^j moves. The jump table gives the last town, and the cost table gives the sum of all departure tolls. Build a longer block by chaining two half blocks. For a query, consume the set bits of the move count, updating the total before moving to the next town.",
  invariant:"A block of length one has exactly the given road and toll. If a half block lands at v, the next half begins there, so the two stored costs cover disjoint steps of the same walk. After processing each selected bit, the current town and bill describe exactly the number of moves consumed so far.",
  pseudocode:"jump[0][u], cost[0][u] = given road and fee\nfor j = 1 through 39:\n  v = jump[j−1][u] for each u\n  jump[j][u] = jump[j−1][v]\n  cost[j][u] = cost[j−1][u] + cost[j−1][v]\nfor each set bit j in k:\n  add cost[j][u], then move to jump[j][u]",
  time:"O((n + q) log K) for n towns, q queries and maximum supported move count K",
  space:"O(n log K) for destination and toll tables",
  trace:[
    ["Start at 0 · five moves","Write five as 1 + 4. The edge labels are tolls. The value below a visited town is the bill at its most recent arrival in this example."],
    ["One move · 0 → 1 costs 2","Pay two on departure from 0. The four-move block now starts at 1. Pin town 2 to track how its bill changes after another lap."],
    ["Inside the four-move block · first half","The two moves 1 → 2 → 3 cost 3 + 1 = 4. The bill reaches six. The second half starts at 3 and follows 3 → 1 → 2."],
    ["Five moves · town 2, total 13","The second half costs 4 + 3 = 7. The four-move entry from 1 therefore adds eleven in one lookup. With the first two paid, the bill is thirteen."],
  ],
  misconception:"Doubling the first half’s cost assumes that both halves begin at the same town. The midpoint determines the second fee.",
  debug:"Use a wide integer for both the move count and the cost. For zero moves, leave the start unchanged and report zero.",
  fill:"Why does the second lookup at level j−1 use the first lookup’s destination?",
  edgeCases:["A self-loop charges once per move.","A zero toll still consumes a move.","The final arrival has no extra charge."],
  revision:"Start from 3 and take five moves. Which town supplies the four-move lookup?",
  further:"Replace addition by maximum to report the largest single toll encountered in each walk.",
  quiz:{question:"An eight-move block from 0 ends at 6 and costs 12. The eight-move block from 6 costs 9. What is the cost of sixteen moves from 0?",answers:["24","21","18"],correct:1,feedback:"The second block starts at 6. Its nine adds to the first twelve."},
  practice:{
    title:"Price a long walk",
    description:"Each town has exactly one outgoing road. Pay that road’s toll every time you leave. For each independent query report the final town and total toll after exactly k moves.",
    format:"Read n q, then n rows destination toll in order of starting town, then q rows start k. Print the final town and bill on one line per query.",
    constraints:"1 ≤ n ≤ 500, 1 ≤ q ≤ 100, 0 ≤ k ≤ 1000000000000, 0 ≤ toll ≤ 1000. Town IDs are 0 through n−1.",
    input:"4 1\n1 2\n2 3\n3 1\n1 4\n0 5\n",output:"2 13\n",
    hints:["Forty binary levels cover every allowed move count.","Read both entries for a selected bit at the current town before changing it."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int jump[40][500];
static long long cost[40][500];
int main(void) {
    int n, q;
    if (scanf("%d%d",&n,&q) != 2) return 1;
    for (int u = 0; u < n; u++)
        if (scanf("%d%lld",&jump[0][u],&cost[0][u]) != 2) return 1;
    for (int j = 1; j < 40; j++) {
        for (int u = 0; u < n; u++) {
            int v = jump[j-1][u];
            jump[j][u] = jump[j-1][v];
            cost[j][u] = cost[j-1][u]+cost[j-1][v];
        }
    }
    while (q--) {
        int u;
        long long k, bill = 0;
        if (scanf("%d%lld",&u,&k) != 2) return 1;
        for (int j = 0; j < 40; j++) if (k & (1LL<<j)) {
            bill += cost[j][u];
            u = jump[j][u];
        }
        printf("%d %lld\n",u,bill);
    }
    return 0;
}`,
    python:String.raw`n, q = map(int, input().split())
roads = [tuple(map(int,input().split())) for _ in range(n)]
jump = [[v for v,w in roads]]
cost = [[w for v,w in roads]]
for j in range(1,40):
    p, c = jump[-1], cost[-1]
    jump.append([p[v] for v in p])
    cost.append([c[u]+c[v] for u,v in enumerate(p)])
for _ in range(q):
    u, k = map(int, input().split())
    bill = 0
    for j in range(40):
        if k & (1<<j):
            bill += cost[j][u]
            u = jump[j][u]
    print(u,bill)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), q = in.nextInt();
        int[][] jump = new int[40][n];
        long[][] cost = new long[40][n];
        for (int u = 0; u < n; u++) {
            jump[0][u] = in.nextInt();
            cost[0][u] = in.nextLong();
        }
        for (int j = 1; j < 40; j++) {
            for (int u = 0; u < n; u++) {
                int v = jump[j-1][u];
                jump[j][u] = jump[j-1][v];
                cost[j][u] = cost[j-1][u]+cost[j-1][v];
            }
        }
        while (q-- > 0) {
            int u = in.nextInt();
            long k = in.nextLong(), bill = 0;
            for (int j = 0; j < 40; j++) if ((k & (1L<<j)) != 0) {
                bill += cost[j][u];
                u = jump[j][u];
            }
            System.out.println(u+" "+bill);
        }
    }
}`,
  },
}]);
