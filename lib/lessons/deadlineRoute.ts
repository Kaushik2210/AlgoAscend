import { defineTopics } from "./define.ts";

export const deadlineRoute = defineTopics([{
  id:"route-before-deadline",stage:14,minutes:30,
  title:"Coding mock: Deliver before the deadline",
  objective:"Find the cheapest route that reaches the destination on time, keeping multiple arrival times for the same vertex.",
  prerequisites:"Directed graphs, edge relaxation and dynamic programming.",
  analogy:"A cheaper train may arrive too late to catch the last shuttle. Keep the earlier ticket in consideration even when it costs more.",
  explanation:"Let fee[t][v] be the minimum cost to reach v in exactly t minutes. Start with fee[0][0] = 0. For each minute scan the roads and extend every reachable state to its arrival minute if that fits the limit. The answer is the smallest destination fee across all allowed arrival times. The diagram summarizes the best fee seen by each minute, while the table in the code keeps the exact times.",
  invariant:"Every road takes positive time, so a state at minute t can only depend on earlier rows. Every route to that state ends with one of those road transitions. The cheaper of two routes arriving at the same time and vertex can replace the other without changing future options. Two different arrival times may both be useful.",
  pseudocode:"fee[0][0] = 0, other states = infinity\nfor t from 0 through limit:\n  for each road u → v taking d minutes and price p:\n    if t + d ≤ limit and fee[t][u] is finite:\n      minimize fee[t+d][v] with fee[t][u] + p\nreturn minimum destination fee over times, or −1",
  time:"O((T + 1) × (n + m)) for a T-minute budget and m roads",
  space:"O((T + 1) × n + m) for exact arrival costs and the roads",
  trace:[
    ["Minute 0 · limit 4","Deliver from 0 to 3. Edge labels give prices. The fast road to 1 takes one minute and costs 6. The slow road to 2 takes two minutes and costs 1."],
    ["By minute 2 · two arrivals","From 1 the final road takes two minutes and costs 1. From 2 a one-minute ride to 3 costs 9. A one-minute detour from 2 to 1 costs only 1."],
    ["By minute 3 · best fee 7","The route 0 → 1 → 3 arrives for 7, beating the route through 2 for 10. Meanwhile 0 → 2 → 1 reaches 1 for just 2. Compare the remaining time with the final road’s duration."],
    ["Minute 4 · keep the earlier arrival","The cheaper arrival at 1 would reach the goal at minute 5. Keeping the minute-1 state at vertex 1 lets us finish at minute 3 for 7. The deadline allows early arrivals."],
  ],
  misconception:"Keeping only the cheapest fee at each vertex can erase the only arrival early enough to complete the trip.",
  debug:"Increase the example deadline to 5. The route through 2 and then 1 becomes legal and the answer drops to 3.",
  fill:"Why must the final minimum include times before the deadline?",
  edgeCases:["Arriving exactly at the deadline is legal.","A zero-price road still consumes time.","If the endpoints coincide, the empty route costs zero."],
  revision:"Write down two arrivals at vertex 1 and explain why neither is better on both time and price.",
  further:"Discard an arrival only when another arrival at the same vertex is no later and no more expensive.",
  quiz:{question:"At one station you have arrivals (minute, cost) of (2, 8), (3, 9) and (5, 2). Which is safe to discard?",answers:["(2, 8)","(3, 9)","(5, 2)"],correct:1,feedback:"The minute-2 arrival is earlier and cheaper than the minute-3 arrival. The late low-price option can still be useful."},
  practice:{
    title:"Minimum fee on time",
    description:"Start at vertex 0 at minute 0. Every directed road takes a positive number of minutes and charges a fee. Reach vertex n−1 no later than minute T for the smallest total fee.",
    format:"Read n m T and then m rows u v duration fee. Print the minimum total fee, or −1 if no route meets the deadline.",
    constraints:"1 ≤ n ≤ 100, 0 ≤ m ≤ 400, 0 ≤ T ≤ 200, 0 ≤ u,v < n, 1 ≤ duration ≤ 200 and 0 ≤ fee ≤ 10000.",
    input:"4 5 4\n0 1 1 6\n0 2 2 1\n2 1 1 1\n1 3 2 1\n2 3 1 9\n",output:"7\n",
    hints:["One price per vertex loses time information.","Index by the exact arrival minute. Every allowed road moves to a later row."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000000
typedef struct { int u, v, minutes, price; } Road;
static int fee[201][100];
int main(void) {
    int n, m, limit;
    Road roads[400];
    if (scanf("%d%d%d", &n, &m, &limit) != 3) return 1;
    for (int i = 0; i < m; i++) {
        Road *r = &roads[i];
        if (scanf("%d%d%d%d", &r->u, &r->v, &r->minutes, &r->price) != 4) return 1;
    }
    for (int t = 0; t <= limit; t++)
        for (int v = 0; v < n; v++) fee[t][v] = INF;
    fee[0][0] = 0;
    int best = INF;
    for (int t = 0; t <= limit; t++) {
        if (fee[t][n-1] < best) best = fee[t][n-1];
        for (int i = 0; i < m; i++) {
            Road r = roads[i];
            int next = t + r.minutes;
            if (next > limit || fee[t][r.u] == INF) continue;
            int candidate = fee[t][r.u] + r.price;
            if (candidate < fee[next][r.v]) fee[next][r.v] = candidate;
        }
    }
    printf("%d\n", best == INF ? -1 : best);
    return 0;
}`,
    python:String.raw`import sys
from math import inf

data = iter(map(int, sys.stdin.read().split()))
n, m, limit = next(data), next(data), next(data)
roads = [(next(data), next(data), next(data), next(data)) for _ in range(m)]
fee = [[inf] * n for _ in range(limit + 1)]
fee[0][0] = 0
for t in range(limit + 1):
    for u, v, duration, price in roads:
        end = t + duration
        if end <= limit and fee[t][u] != inf:
            fee[end][v] = min(fee[end][v], fee[t][u] + price)
best = min(row[-1] for row in fee)
print(-1 if best == inf else best)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), limit = in.nextInt();
        int[][] roads = new int[m][4];
        for (int[] r : roads)
            for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        int[][] fee = new int[limit+1][n];
        for (int[] row : fee) Arrays.fill(row, Integer.MAX_VALUE);
        fee[0][0] = 0;
        int best = Integer.MAX_VALUE;
        for (int t = 0; t <= limit; t++) {
            best = Math.min(best, fee[t][n-1]);
            for (int[] r : roads) {
                int u = r[0], v = r[1], end = t + r[2];
                if (end > limit || fee[t][u] == Integer.MAX_VALUE) continue;
                fee[end][v] = Math.min(fee[end][v], fee[t][u] + r[3]);
            }
        }
        System.out.println(best == Integer.MAX_VALUE ? -1 : best);
    }
}`,
  },
}]);
