import { defineTopics } from "./define.ts";

export const shiftPartition = defineTopics([{
  id:"shift-partition",stage:14,minutes:30,
  title:"Coding mock: Partition the shifts",
  objective:"Divide ordered work into exactly d nonempty shifts while minimizing the sum of the peak loads.",
  prerequisites:"Prefix DP, partition points and running maxima.",
  analogy:"An equipment rental charges each shift for its heaviest job. Putting two heavy jobs in the same shift can save money, but every shift must have work.",
  explanation:"Let dp[s][i] be the cheapest way to finish the first i jobs in exactly s shifts. Try every possible start of the last shift. If the first j jobs were done earlier, add dp[s−1][j] to the largest load among jobs j+1 through i. Move j backward and update that peak with one comparison per step. Keep just the previous and current rows.",
  invariant:"Every valid schedule has a unique last cut. Its last shift is nonempty and leaves at least s−1 jobs for earlier shifts. Replacing those earlier shifts with an optimal prefix leaves the final peak unchanged. Checking all legal cuts therefore attains the minimum.",
  pseudocode:"if d > n: return −1\nprevious[0] = 0, other entries = ∞\nfor s from 1 to d:\n  reset current to ∞\n  for i from s to n:\n    peak = 0\n    for j from i−1 down to s−1:\n      peak = max(peak, load[j])\n      minimize current[i] with previous[j] + peak\n  previous = current\nreturn previous[n]",
  time:"O(d × n²) because the final peak is updated in constant time per cut",
  space:"O(n) for two rows of prefix costs",
  trace:[
    ["One shift · 6, 6, 6, 7, 7","The loads are 6, 2, 4, 7 and 3 in that order. With no cut the cost is the running maximum. Only the fourth job raises the peak."],
    ["Two shifts · first three jobs cost 10","The first two jobs must split as 6 and 2, costing 8. With three jobs, cutting after either the first or second gives 6 + 4 = 10."],
    ["Four jobs · cost 13","The fourth job has load 7, so every possible final shift ending there has peak 7. The earlier shift always contains the first job of load 6. Add one more job of load 3 next."],
    ["Five jobs · cost 10","A final shift containing only the 3 leaves a prefix costing 7. Earlier cuts cost 6 + 7 = 13. Adding a job can lower the optimum because the cut can move."],
  ],
  misconception:"Reusing an old cut after adding a job can miss a new optimum. The best cut can move even when the new job is light.",
  debug:"If d equals n, each job occupies its own shift. If d is 1, the answer is the entire row’s maximum.",
  fill:"For s shifts and i jobs, why are the only legal previous prefix lengths from s−1 to i−1?",
  edgeCases:["More shifts than jobs is impossible.","A zero load is still a job.","Equal loads can give many optimal cut positions."],
  revision:"Show how the same load of 7 moves between shifts when the fifth job arrives.",
  further:"Store the best last cut for each state and reconstruct all shift boundaries.",
  quiz:{question:"Which earlier prefix length is illegal when splitting five jobs into three nonempty shifts?",answers:["1","2","4"],correct:0,feedback:"The first two shifts each need a job. A one-job prefix cannot fill both."},
  practice:{
    title:"Minimize peak rental charges",
    description:"Keep the job order fixed and divide the sequence into exactly d nonempty contiguous shifts. A shift costs its largest job load. Minimize the sum of the shift costs.",
    format:"Read n d and then n integer loads. Print the minimum total or −1 if no valid schedule exists.",
    constraints:"1 ≤ n ≤ 200, 1 ≤ d ≤ 30 and 0 ≤ loads ≤ 10000.",
    input:"5 2\n6 2 4 7 3\n",output:"10\n",
    hints:["Fix the last cut and ask what the earlier shifts must have cost.","Scan the final shift backward, keeping its peak so each cut takes constant time."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000000
int main(void) {
    int n, d, load[200], rows[2][201];
    if (scanf("%d%d", &n, &d) != 2) return 1;
    if (d > n) { puts("-1"); return 0; }
    for (int i = 0; i < n; i++)
        if (scanf("%d", &load[i]) != 1) return 1;
    int *prev = rows[0], *cur = rows[1];
    prev[0] = 0;
    for (int i = 1; i <= n; i++) prev[i] = INF;
    for (int s = 1; s <= d; s++) {
        for (int i = s; i <= n; i++) {
            int peak = 0;
            cur[i] = INF;
            for (int j = i - 1; j >= s - 1; j--) {
                if (load[j] > peak) peak = load[j];
                if (prev[j] + peak < cur[i]) cur[i] = prev[j] + peak;
            }
        }
        int *tmp = prev;
        prev = cur;
        cur = tmp;
    }
    printf("%d\n", prev[n]);
    return 0;
}`,
    python:String.raw`import sys
from math import inf

n, days, *load = map(int, sys.stdin.read().split())
if days > n:
    print(-1)
    sys.exit()
prev = [0] + [inf] * n
for s in range(1, days + 1):
    cur = [inf] * (n + 1)
    for i in range(s, n + 1):
        peak = 0
        for j in range(i - 1, s - 2, -1):
            peak = max(peak, load[j])
            cur[i] = min(cur[i], prev[j] + peak)
    prev = cur
print(prev[n])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), days = in.nextInt();
        if (days > n) { System.out.println(-1); return; }
        int[] load = new int[n], prev = new int[n+1];
        for (int i = 0; i < n; i++) load[i] = in.nextInt();
        Arrays.fill(prev, 1000000000);
        prev[0] = 0;
        for (int s = 1; s <= days; s++) {
            int[] cur = new int[n+1];
            Arrays.fill(cur, 1000000000);
            for (int i = s; i <= n; i++) {
                int peak = 0;
                for (int j = i-1; j >= s-1; j--) {
                    peak = Math.max(peak, load[j]);
                    cur[i] = Math.min(cur[i], prev[j] + peak);
                }
            }
            prev = cur;
        }
        System.out.println(prev[n]);
    }
}`,
  },
}]);
