import { defineTopics } from "./define.ts";

export const mergeKPiles = defineTopics([{
  id:"merge-k-piles",stage:9,minutes:19,
  title:"Merge exactly k adjacent piles",
  objective:"Use interval DP to find the lowest total cost when each operation must combine exactly k neighboring piles.",
  prerequisites:"Prefix sums and interval DP with split points.",
  analogy:"A machine accepts exactly k bundles. Feeding it a bundle again charges its weight again. Cheap early combinations can reduce the total handling bill.",
  explanation:"Each merge removes k−1 piles. Reject the whole request unless n−1 is divisible by k−1. For an interval of length L, store the least cost to leave 1 + ((L−1) mod (k−1)) piles. Try splits whose left part can become one pile, stepping by k−1. If the combined pieces can collapse into one, add the interval sum for that final merge.",
  invariant:"Every surviving pile represents a contiguous segment. Before a final collapse, or at the end when multiple piles remain, the leftmost pile comes from a prefix of length 1 modulo k−1. Splitting there leaves the suffix at its smallest feasible pile count. Trying every such prefix covers an optimal construction. A final charge is needed precisely when the two sides together leave k piles.",
  pseudocode:"reject if (n−1) mod (k−1) ≠ 0\ndp[i][i] = 0\nfor each length L from 2 to n:\n  for interval [l,r] of length L:\n    minimize dp[l][s] + dp[s+1][r] over s = l, l+k−1, ... < r\n    if (L−1) mod (k−1) == 0: add sum(l,r)\nreturn dp[0][n−1]",
  time:"O(n³) worst case with constant-time interval sums",
  space:"O(n²) for the interval table",
  trace:[
    ["Five piles · two merges","The weights are 3, 5, 1, 2 and 6. Each operation combines three piles, so the count falls from five to three to one. The last charge must be seventeen."],
    ["Try the first two triples","Merging indices 0 through 2 costs nine. Indices 1 through 3 cost eight. These intervals need no earlier merge, so their prior costs are zero."],
    ["Try the last triple · cost nine","The last option combines 1, 2 and 6 for nine. The cheapest first move is the middle triple. Pin the final Cost cell and compare the three candidate costs."],
    ["Middle first · total 25","Pay eight to get piles 3, 8 and 6. Their sum is seventeen, the final charge. The best complete plan pays eight plus seventeen."],
  ],
  misconception:"Charging every interval sum bills for operations that never took place. A length-two interval with k = 3 stays as two piles for free.",
  debug:"An interval shorter than k has cost zero for its minimal reachable pile count. A whole input of that length may still be impossible to reduce to one.",
  fill:"Why does the loop over split positions advance by k−1 rather than k?",
  edgeCases:["A single pile needs no operation.","With k = 2 every length is feasible.","With k = 3 an even number of starting piles cannot finish at one."],
  revision:"Change the last weight to one. Which first merge wins now?",
  further:"Store a minimizing split in every interval and print the merge order by traversing the two sides first.",
  quiz:{question:"With k = 4, which starting count can finish at one?",answers:["6","7","8"],correct:1,feedback:"Each merge removes three piles. Seven becomes four and then one."},
  practice:{
    title:"Fixed-size merge machine",
    description:"Merge exactly k consecutive piles into one pile whose weight is their sum. The operation costs that sum. Reduce all piles to one at minimum total cost while preserving order.",
    format:"Read n k, then n weights. Print the minimum cost or −1 if the operation count is impossible.",
    constraints:"1 ≤ n ≤ 60, 2 ≤ k ≤ 10. Weights are integers from 1 through 1000.",
    input:"5 3\n3 5 1 2 6\n",output:"25\n",
    hints:["Check how many piles one operation removes.","Each left piece reduced to a single pile has length 1 plus a multiple of k−1. Add the final sum only when a full collapse is possible."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <limits.h>
static int dp[60][60], prefix[61];
int main(void) {
    int n, k;
    if (scanf("%d%d",&n,&k) != 2) return 1;
    for (int i = 0; i < n; i++) {
        int w;
        if (scanf("%d",&w) != 1) return 1;
        prefix[i+1] = prefix[i]+w;
    }
    if ((n-1)%(k-1)) { puts("-1"); return 0; }
    for (int len = 2; len <= n; len++) {
        for (int l = 0; l+len <= n; l++) {
            int r = l+len-1, best = INT_MAX;
            for (int s = l; s < r; s += k-1) {
                int cost = dp[l][s]+dp[s+1][r];
                if (cost < best) best = cost;
            }
            if ((len-1)%(k-1) == 0) best += prefix[r+1]-prefix[l];
            dp[l][r] = best;
        }
    }
    printf("%d\n",dp[0][n-1]);
    return 0;
}`,
    python:String.raw`import sys

n, k, *weights = map(int,sys.stdin.read().split())
if (n-1) % (k-1):
    print(-1)
    sys.exit()
prefix = [0]
for w in weights:
    prefix.append(prefix[-1]+w)
dp = [[0]*n for _ in range(n)]
for length in range(2,n+1):
    for l in range(n-length+1):
        r = l+length-1
        dp[l][r] = min(dp[l][s]+dp[s+1][r] for s in range(l,r,k-1))
        if (length-1) % (k-1) == 0:
            dp[l][r] += prefix[r+1]-prefix[l]
print(dp[0][n-1])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), k = in.nextInt();
        int[] prefix = new int[n+1];
        for (int i = 0; i < n; i++) prefix[i+1] = prefix[i]+in.nextInt();
        if ((n-1)%(k-1) != 0) { System.out.println(-1); return; }
        int[][] dp = new int[n][n];
        for (int len = 2; len <= n; len++) {
            for (int l = 0; l+len <= n; l++) {
                int r = l+len-1, best = Integer.MAX_VALUE;
                for (int s = l; s < r; s += k-1)
                    best = Math.min(best,dp[l][s]+dp[s+1][r]);
                if ((len-1)%(k-1) == 0) best += prefix[r+1]-prefix[l];
                dp[l][r] = best;
            }
        }
        System.out.println(dp[0][n-1]);
    }
}`,
  },
}]);
