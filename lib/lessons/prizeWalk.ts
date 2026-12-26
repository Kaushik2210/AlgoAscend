import { defineTopics } from "./define.ts";

export const prizeWalk = defineTopics([{
  id:"prize-walk",stage:14,minutes:30,
  title:"Coding mock: Collect prizes and return",
  objective:"Plan a round trip that maximizes unique prizes while respecting a travel budget.",
  prerequisites:"All-pairs shortest paths and subset DP.",
  analogy:"Choose the checkpoints to stamp on a scavenger hunt. You can cross a checkpoint many times, but it earns only one stamp. Save time for the trip home.",
  explanation:"Compute shortest travel times between every pair. Let dp[mask][u] be the minimum time to visit the selected checkpoints in some order, ending at u. Extend to an unselected checkpoint v at the shortest travel cost. Credit a mask only if the endpoint can also return to 0 within budget.",
  invariant:"The selected mask lists guaranteed prizes. A shortest leg may pass through an extra checkpoint, which only helps because all rewards are nonnegative. Thus every credited value is achievable or better. Conversely, list the distinct towns of an optimal walk in first-visit order. Replacing the segments between those visits by shortest paths cannot increase the time. The DP considers that order, so it cannot miss the optimum.",
  pseudocode:"d = all-pairs shortest travel times\ndp[1][0] = 0\nfor each mask containing town 0:\n  for each reachable endpoint u:\n    if dp[mask][u] + d[u][0] ≤ budget: credit the mask\n    for each unselected v:\n      minimize dp[mask plus v][v] via u\nreturn highest credited reward",
  time:"O(n³ + n² × 2ⁿ) for shortest paths and checkpoint transitions",
  space:"O(n² + n × 2ⁿ) for distances and the subset table",
  trace:[
    ["Start at 0 · six minutes","Prizes at towns 0 through 3 are 5, 4, 8 and 10. Collect five immediately. Edge labels show travel minutes. The numbers under towns show credited prizes."],
    ["Try 3 · reward 15","Three minutes out and three back use the entire budget. The biggest individual prize gives fifteen with the starting town. Compare this with another route."],
    ["Try 0 → 1 → 2 · reward 17","Two minutes reach 1 and one more reaches 2. The three selected towns pay 5 + 4 + 8. Pin 1 to inspect the roads that lead back home."],
    ["Return through 1 · finish with 17","The return costs three more minutes. Passing 1 and 0 again adds no reward. Visiting both branches would require twelve minutes, so seventeen wins."],
  ],
  misconception:"Forbidding a second visit to a junction can destroy the only route home. Track distinct rewards separately from movement.",
  debug:"Check the return time before crediting any candidate. An unreachable leg must stay too expensive even when added to another distance.",
  fill:"Why can a shortest leg passing through an unselected checkpoint only improve the guaranteed reward?",
  edgeCases:["With zero time, collect only the starting prize.","Disconnected towns cannot be selected.","Returning exactly at the limit is legal."],
  revision:"Raise the budget to ten minutes. Which prize can you add to the trip to 3?",
  further:"Save a predecessor per state and use shortest-path reconstruction to expand each leg into actual roads.",
  quiz:{question:"A route has used seven of ten minutes. The shortest way home takes four. Can you credit it?",answers:["Yes","No","Only with a new prize"],correct:1,feedback:"The earliest possible return is minute eleven. The budget includes the journey home."},
  practice:{
    title:"Collect prizes and return",
    description:"Start and finish at town 0 within the time budget. Collect the prize at every town visited, including 0, at most once per town. Undirected roads and towns may be revisited. Maximize the total prize.",
    format:"Read n m budget, n prize values in town order, then m roads u v minutes. Print the maximum prize. Staying at 0 is allowed.",
    constraints:"1 ≤ n ≤ 12, 0 ≤ m ≤ 66, 0 ≤ budget ≤ 1000. Prizes range from 0 to 10000. Road times are 1 to 100. Towns are 0 through n−1. No loops or repeated roads.",
    input:"4 3 6\n5 4 8 10\n0 1 2\n1 2 1\n0 3 3\n",output:"17\n",
    hints:["Use shortest distances between selected checkpoints, allowing intermediate visits.","Keep the least time for each selected set and endpoint. Always reserve the cost of returning."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000
static int d[12][12], dp[1<<12][12];
int main(void) {
    int n, m, budget, prize[12], best = 0;
    if (scanf("%d%d%d",&n,&m,&budget) != 3) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d",&prize[i]) != 1) return 1;
        for (int j = 0; j < n; j++) d[i][j] = i == j ? 0 : INF;
    }
    while (m--) {
        int a, b, w;
        if (scanf("%d%d%d",&a,&b,&w) != 3) return 1;
        d[a][b] = d[b][a] = w;
    }
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                int via = d[i][k]+d[k][j];
                if (via < d[i][j]) d[i][j] = via;
            }
    for (int mask = 0; mask < (1<<n); mask++)
        for (int i = 0; i < n; i++) dp[mask][i] = INF;
    dp[1][0] = 0;
    for (int mask = 1; mask < (1<<n); mask += 2) {
        int score = 0;
        for (int i = 0; i < n; i++) if (mask&(1<<i)) score += prize[i];
        for (int u = 0; u < n; u++) {
            int time = dp[mask][u];
            if (time+d[u][0] > budget) continue;
            if (score > best) best = score;
            for (int v = 1; v < n; v++) if (!(mask&(1<<v))) {
                int next = mask|(1<<v);
                if (time+d[u][v] < dp[next][v]) dp[next][v] = time+d[u][v];
            }
        }
    }
    printf("%d\n",best);
    return 0;
}`,
    python:String.raw`n, m, budget = map(int, input().split())
prize = list(map(int, input().split()))
inf = float('inf')
d = [[0 if i == j else inf for j in range(n)] for i in range(n)]
for _ in range(m):
    a, b, w = map(int, input().split())
    d[a][b] = d[b][a] = w
for k in range(n):
    for i in range(n):
        for j in range(n):
            d[i][j] = min(d[i][j], d[i][k]+d[k][j])
dp = [[inf]*n for _ in range(1<<n)]
dp[1][0] = 0
best = 0
for mask in range(1,1<<n,2):
    score = sum(prize[i] for i in range(n) if mask & (1<<i))
    for u, time in enumerate(dp[mask]):
        if time+d[u][0] > budget:
            continue
        best = max(best,score)
        for v in range(1,n):
            if not mask & (1<<v):
                nxt = mask | (1<<v)
                dp[nxt][v] = min(dp[nxt][v],time+d[u][v])
print(best)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), budget = in.nextInt();
        int[] prize = new int[n];
        int[][] d = new int[n][n];
        for (int i = 0; i < n; i++) {
            prize[i] = in.nextInt();
            Arrays.fill(d[i],1000000);
            d[i][i] = 0;
        }
        while (m-- > 0) {
            int a = in.nextInt(), b = in.nextInt();
            d[a][b] = d[b][a] = in.nextInt();
        }
        for (int k = 0; k < n; k++)
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++)
                    d[i][j] = Math.min(d[i][j],d[i][k]+d[k][j]);
        int[][] dp = new int[1<<n][n];
        for (int[] row : dp) Arrays.fill(row,1000000);
        dp[1][0] = 0;
        int best = 0;
        for (int mask = 1; mask < dp.length; mask += 2) {
            int score = 0;
            for (int i = 0; i < n; i++) if ((mask&(1<<i)) != 0) score += prize[i];
            for (int u = 0; u < n; u++) {
                int time = dp[mask][u];
                if (time+d[u][0] > budget) continue;
                best = Math.max(best,score);
                for (int v = 1; v < n; v++) if ((mask&(1<<v)) == 0) {
                    int next = mask|(1<<v);
                    dp[next][v] = Math.min(dp[next][v],time+d[u][v]);
                }
            }
        }
        System.out.println(best);
    }
}`,
  },
}]);
