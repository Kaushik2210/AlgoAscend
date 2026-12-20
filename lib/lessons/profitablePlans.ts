import { defineTopics } from "./define.ts";

export const profitablePlans = defineTopics([{
  id:"profitable-plans",stage:14,minutes:30,
  title:"Coding mock: Count profitable plans",
  objective:"Count subsets under a spending limit by compressing all profits at or above the goal into one column.",
  prerequisites:"0/1 knapsack, modular counting and descending updates.",
  analogy:"A grant committee cares how much funding remains and whether a proposal meets its impact target. Extra impact beyond the target never changes eligibility.",
  explanation:"Store counts by exact cost and profit capped at the goal. Seed one empty plan. Each project can be skipped by leaving cells intact or selected by moving its count to a higher cost row. Update costs downward so those new counts cannot use the project again. Add the goal column across all affordable rows.",
  invariant:"Every subset either excludes the current project or includes it exactly once. Removing that project uniquely recovers the prior subset. Positive costs and descending iteration keep the source row unchanged until read. Since profits never decrease, all totals at or above the goal have identical eligibility under every future choice.",
  pseudocode:"ways[0][0] = 1\nfor project (cost, profit):\n  for b from budget down to cost:\n    for p from 0 through goal:\n      q = min(goal, p + profit)\n      add ways[b−cost][p] to ways[b][q] modulo M\nreturn sum of ways[b][goal] over all b modulo M",
  time:"O(n × (B + 1) × (P + 1)) for budget B and profit target P",
  space:"O((B + 1) × (P + 1)) for a single table",
  trace:[
    ["Budget 3 · profit goal 2","Rows track exact spending. The final column includes every profit of two or more. Begin with the empty plan at cost zero and profit zero."],
    ["Project A · cost 1, profit 1","Keep the empty plan. Taking A creates one plan at cost one and profit one. Processing downward prevents an accidental second copy of A."],
    ["Project B · cost 2, profit 1","B alone reaches cost two and profit one. Combining B with A spends three and earns two. That is the first qualifying plan."],
    ["Project C · cost 3, profit 5","C alone earns five. Cap it at two and add it to the same cell as A+B. C cannot join another project within budget. The goal column sums to two."],
  ],
  misconception:"Reading only the bottom-right cell discards qualifying plans that spend less than the budget.",
  debug:"At a zero goal every affordable subset qualifies, including the empty one. With one affordable project, expect two.",
  fill:"Why does processing budget rows downward keep a selected project from being selected again?",
  edgeCases:["The empty plan earns zero.","Different project IDs can have identical prices and profits.","An over-budget project contributes nothing."],
  revision:"Increase the budget to four and identify the new qualifying subset. Point to its destination row.",
  further:"Replace the upper spending limit with an exact spending requirement and change only the final aggregation.",
  quiz:{question:"The goal is 4 and a plan has capped profit 3. Which column receives it after adding profit 5?",answers:["8","5","4"],correct:2,feedback:"Every total of at least four belongs to the final column. Keep the number of plans landing there."},
  practice:{
    title:"Fund qualifying projects",
    description:"Pick a subset of distinct projects with total cost at most B and total profit at least P. Each project can be used once. Count qualifying subsets modulo 1000000007. Include the empty set if it qualifies.",
    format:"Read n B P, then n pairs cost profit. Print the count modulo 1000000007.",
    constraints:"1 ≤ n ≤ 60, 0 ≤ B, P ≤ 60, 1 ≤ cost ≤ 60, 0 ≤ profit ≤ 100.",
    input:"3 3 2\n1 1\n2 1\n3 5\n",output:"2\n",
    hints:["Merge all profits greater than or equal to the goal.","Keep exact costs, update them downward and sum the goal column."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define MOD 1000000007
static int ways[61][61];
int main(void) {
    int n, budget, goal;
    if (scanf("%d%d%d", &n, &budget, &goal) != 3) return 1;
    ways[0][0] = 1;
    for (int i = 0; i < n; i++) {
        int cost, gain;
        if (scanf("%d%d", &cost, &gain) != 2) return 1;
        for (int b = budget; b >= cost; b--) {
            for (int p = 0; p <= goal; p++) {
                int q = p+gain < goal ? p+gain : goal;
                ways[b][q] = (ways[b][q] + ways[b-cost][p]) % MOD;
            }
        }
    }
    int ans = 0;
    for (int b = 0; b <= budget; b++) ans = (ans + ways[b][goal]) % MOD;
    printf("%d\n", ans);
    return 0;
}`,
    python:String.raw`import sys

it = iter(map(int, sys.stdin.read().split()))
n, budget, goal = next(it), next(it), next(it)
mod = 1000000007
ways = [[0] * (goal+1) for _ in range(budget+1)]
ways[0][0] = 1
for _ in range(n):
    cost, gain = next(it), next(it)
    for b in range(budget, cost-1, -1):
        for p in range(goal+1):
            q = min(goal, p+gain)
            ways[b][q] = (ways[b][q] + ways[b-cost][p]) % mod
print(sum(row[goal] for row in ways) % mod)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), budget = in.nextInt(), goal = in.nextInt();
        int mod = 1000000007;
        int[][] ways = new int[budget+1][goal+1];
        ways[0][0] = 1;
        for (int i = 0; i < n; i++) {
            int cost = in.nextInt(), gain = in.nextInt();
            for (int b = budget; b >= cost; b--) {
                for (int p = 0; p <= goal; p++) {
                    int q = Math.min(goal, p+gain);
                    ways[b][q] = (ways[b][q] + ways[b-cost][p]) % mod;
                }
            }
        }
        int ans = 0;
        for (int[] row : ways) ans = (ans + row[goal]) % mod;
        System.out.println(ans);
    }
}`,
  },
}]);
