import { defineTopics } from "./define.ts";

export const optimalSearchTree = defineTopics([{
  id:"optimal-search-tree",stage:9,minutes:20,
  title:"Optimal binary search trees",
  objective:"Choose roots that minimize the total comparisons made by a known collection of successful searches.",
  prerequisites:"Binary search trees, prefix sums and interval DP.",
  analogy:"A librarian checks one shelf label at a time. Putting a popular label near the entrance saves work, but the labels on each side still need an efficient search order.",
  explanation:"Represent a sorted interval by its first and last key. Trying key k as root leaves independent smaller and larger intervals. Every search in the interval compares against k once. Add the total frequency of the interval to the optimal costs of the left and right children. Try every k and keep the minimum. Prefix sums make the frequency total constant time.",
  invariant:"The search order forces each subtree to contain a contiguous interval. For a fixed root, replacing a child by a cheaper tree affects only that child’s searches. Thus optimal children give the best possible tree for each root, and testing all roots covers every ordered tree.",
  pseudocode:"empty intervals cost 0\nfor each interval [l, r] by increasing length:\n  total = prefix[r+1] − prefix[l]\n  for each root k in [l, r]:\n    minimize cost[l][r] with total + cost[l][k−1] + cost[k+1][r]\nreturn cost[0][n−1]",
  time:"O(n³) for all intervals and possible roots",
  space:"O(n²) for the interval costs and O(n) for prefix sums",
  trace:[
    ["One key · A = 4, B = 2, C = 6","The sorted keys A, B and C are searched 4, 2 and 6 times. With one key, each search takes one comparison. Read the diagonal first."],
    ["A through B · cost 8","Both keys contribute 6 first comparisons. If A is root, the two searches for B need another comparison. If B is root, the four searches for A need another. Choose 6 + 2."],
    ["B through C · cost 10","The interval has 8 searches. C at the root leaves 2 more comparisons for B. B at the root would leave 6 for C. Save 10 for this interval."],
    ["A through C · cost 20","Root A costs 12 + 10. Root B costs 12 + 4 + 6. Root C costs 12 + 8 and wins. Verify the resulting depths directly with 6 × 1 + 4 × 2 + 2 × 3 = 20."],
  ],
  misconception:"Charging just the root’s frequency overlooks the comparison every other lookup also makes at that root.",
  debug:"With three equally popular keys searched once each, the middle root costs 5. A chain costs 6.",
  fill:"Which two prefix sums give the frequency of an inclusive interval from l to r?",
  edgeCases:["An empty subtree costs zero.","A zero-frequency key still belongs in sorted order.","Several roots can tie for the minimum."],
  revision:"Recover the root in the example and verify its total by multiplying each key’s frequency by its comparison depth.",
  further:"Save the winning root for every interval and reconstruct an optimal tree recursively.",
  quiz:{question:"A subtree receives 17 searches. How much extra cost does placing it one level deeper add?",answers:["1","17","The number of keys"],correct:1,feedback:"Every successful search in that subtree makes one more comparison at its new ancestor."},
  practice:{
    title:"Minimize successful lookup cost",
    description:"Build a binary search tree on n distinct keys in sorted order. Key i is searched f[i] times. A search makes one comparison at every visited node including the matching key. Find the minimum total comparisons across all searches.",
    format:"Read n followed by n integer frequencies in increasing key order. Print the minimum total.",
    constraints:"1 ≤ n ≤ 100 and 0 ≤ f[i] ≤ 10000. Only successful searches are counted.",
    input:"3\n4 2 6\n",output:"20\n",
    hints:["Choosing a root splits the sorted keys into two contiguous ranges.","Use shorter intervals first. Every search in the current interval pays for its root."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int dp[102][102], prefix[101];
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 1; i <= n; ++i) {
        int f;
        if (scanf("%d", &f) != 1) return 1;
        prefix[i] = prefix[i-1] + f;
    }
    for (int len = 1; len <= n; ++len) {
        for (int l = 1; l + len - 1 <= n; ++l) {
            int r = l + len - 1, total = prefix[r] - prefix[l-1];
            dp[l][r] = 1000000000;
            for (int k = l; k <= r; ++k) {
                int cost = total + dp[l][k-1] + dp[k+1][r];
                if (cost < dp[l][r]) dp[l][r] = cost;
            }
        }
    }
    printf("%d\n", dp[1][n]);
    return 0;
}`,
    python:String.raw`import sys
from itertools import accumulate

n, *freq = map(int, sys.stdin.read().split())
prefix = [0] + list(accumulate(freq))
dp = [[0] * (n + 2) for _ in range(n + 2)]
for length in range(1, n + 1):
    for left in range(1, n - length + 2):
        right = left + length - 1
        total = prefix[right] - prefix[left - 1]
        dp[left][right] = total + min(
            dp[left][k - 1] + dp[k + 1][right]
            for k in range(left, right + 1)
        )
print(dp[1][n])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] prefix = new int[n+1];
        for (int i = 1; i <= n; i++) prefix[i] = prefix[i-1] + in.nextInt();
        int[][] dp = new int[n+2][n+2];
        for (int len = 1; len <= n; len++) {
            for (int l = 1; l + len - 1 <= n; l++) {
                int r = l + len - 1, total = prefix[r] - prefix[l-1];
                dp[l][r] = Integer.MAX_VALUE;
                for (int k = l; k <= r; k++) {
                    int cost = total + dp[l][k-1] + dp[k+1][r];
                    dp[l][r] = Math.min(dp[l][r], cost);
                }
            }
        }
        System.out.println(dp[1][n]);
    }
}`,
  },
}]);
