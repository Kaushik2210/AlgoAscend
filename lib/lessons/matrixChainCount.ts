import { defineTopics } from "./define.ts";

export const matrixChainCount = defineTopics([{
  id:"optimal-chain-count",stage:9,minutes:19,
  title:"Count every optimal matrix chain",
  objective:"Track both the cheapest multiplication cost and how many parenthesizations attain it.",
  prerequisites:"Interval DP, matrix dimensions and the matrix-chain cost recurrence.",
  analogy:"Several assembly plans may have the same lowest price. For a fixed final join, every cheapest left plan can pair with every cheapest right plan.",
  explanation:"Store cost[i][j] and ways[i][j] together. A single matrix costs zero and has one grouping. For a split after k, sum the two optimal costs and the final multiplication cost d[i] × d[k+1] × d[j+1]. Multiply the two counts. A cheaper split replaces both entries. An equally cheap split adds its count. Only the counts are reduced modulo 1,000,000,007.",
  invariant:"The last multiplication determines a unique split. The two subchains have fixed result dimensions regardless of grouping, so a nonoptimal child could be replaced to improve the whole plan. For each optimal split, left and right choices are independent. Distinct final splits describe disjoint sets of parenthesizations.",
  pseudocode:"each singleton has cost 0 and ways 1\nfor each longer interval [i,j] in increasing length:\n  best = infinity, count = 0\n  for k from i to j−1:\n    price = left cost + right cost + d[i] × d[k+1] × d[j+1]\n    pairs = left ways × right ways\n    if price < best: replace best and count with price and pairs\n    else if price == best: add pairs to count\n  store (best, count modulo M)",
  time:"O(n³) for all intervals and final splits",
  space:"O(n²) for the cost and count tables",
  trace:[
    ["One matrix · cost 0, ways 1","All four matrices A through D are 2 by 2. Intervals of the same length have identical answers here, so each row represents a length. A single matrix has one plan that does no work."],
    ["Two matrices · cost 8, ways 1","AB needs one multiplication at cost 2 × 2 × 2. The same is true for BC and CD."],
    ["Three matrices · cost 16, ways 2","Both (AB)C and A(BC) cost sixteen. Each final split pairs a singleton with a two-matrix chain. The two counts add."],
    ["Four matrices · cost 24, ways 5","Split A from BCD for two plans. Split AB from CD for one plan. Split ABC from D for two more. All three final joins cost twenty-four overall, so the count is 2 + 1 + 2 = 5."],
  ],
  misconception:"Counting tied split points loses the different optimal groupings inside each child interval.",
  debug:"For dimensions 10, 1, 10, 1 the left-first plan costs 200 while the right-first plan costs 20. Only the cheaper plan counts.",
  fill:"When a new split strictly lowers the best price, what should happen to the accumulated number of ways?",
  edgeCases:["A single matrix contributes one empty multiplication plan.","Use a wide integer for products of dimensions.","Equal-cost groupings count separately even if their result matrices agree."],
  revision:"Write all five parenthesizations of ABCD. Sort them by their last multiplication and check the bucket sizes.",
  further:"Recover one optimal grouping by recording the first split that achieves the final cost in every interval.",
  quiz:{question:"An optimal split has three left groupings and four right groupings. How many plans does it contribute?",answers:["7","4","12"],correct:2,feedback:"Each of the three left choices works with each of the four right choices, yielding twelve combinations."},
  practice:{
    title:"Audit multiplication plans",
    description:"Matrix i has d[i] rows and d[i+1] columns, starting at i = 0. Multiply the chain in order. A product of an a by b matrix and a b by c matrix costs a × b × c. Find the minimum cost and the number of different full parenthesizations attaining it.",
    format:"Read n then n+1 dimensions. Print the exact minimum cost and the optimal count modulo 1000000007, separated by a space.",
    constraints:"1 ≤ n ≤ 80, 1 ≤ d[i] ≤ 10000.",
    input:"4\n2 2 2 2 2\n",output:"24 5\n",
    hints:["Store a pair of values per interval. A singleton has exactly one grouping.","Multiply counts inside a split and add counts across equally good splits."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <limits.h>
#define MOD 1000000007
static long long d[81], cost[80][80], ways[80][80];
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i <= n; i++) if (scanf("%lld", &d[i]) != 1) return 1;
    for (int i = 0; i < n; i++) ways[i][i] = 1;
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i+len <= n; i++) {
            int j = i+len-1;
            cost[i][j] = LLONG_MAX;
            for (int k = i; k < j; k++) {
                long long price = cost[i][k] + cost[k+1][j] + d[i]*d[k+1]*d[j+1];
                long long pairs = ways[i][k]*ways[k+1][j] % MOD;
                if (price < cost[i][j]) {
                    cost[i][j] = price;
                    ways[i][j] = pairs;
                } else if (price == cost[i][j]) {
                    ways[i][j] = (ways[i][j]+pairs) % MOD;
                }
            }
        }
    }
    printf("%lld %lld\n", cost[0][n-1], ways[0][n-1]);
    return 0;
}`,
    python:String.raw`import sys

n, *d = map(int, sys.stdin.read().split())
mod = 1000000007
cost = [[0] * n for _ in range(n)]
ways = [[0] * n for _ in range(n)]
for i in range(n):
    ways[i][i] = 1
for length in range(2, n+1):
    for i in range(n-length+1):
        j = i+length-1
        cost[i][j] = float('inf')
        for k in range(i, j):
            price = cost[i][k]+cost[k+1][j]+d[i]*d[k+1]*d[j+1]
            pairs = ways[i][k]*ways[k+1][j] % mod
            if price < cost[i][j]:
                cost[i][j], ways[i][j] = price, pairs
            elif price == cost[i][j]:
                ways[i][j] = (ways[i][j]+pairs) % mod
print(cost[0][-1], ways[0][-1])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), mod = 1000000007;
        long[] d = new long[n+1];
        for (int i = 0; i <= n; i++) d[i] = in.nextLong();
        long[][] cost = new long[n][n], ways = new long[n][n];
        for (int i = 0; i < n; i++) ways[i][i] = 1;
        for (int len = 2; len <= n; len++) {
            for (int i = 0; i+len <= n; i++) {
                int j = i+len-1;
                cost[i][j] = Long.MAX_VALUE;
                for (int k = i; k < j; k++) {
                    long price = cost[i][k]+cost[k+1][j]+d[i]*d[k+1]*d[j+1];
                    long pairs = ways[i][k]*ways[k+1][j] % mod;
                    if (price < cost[i][j]) {
                        cost[i][j] = price;
                        ways[i][j] = pairs;
                    } else if (price == cost[i][j]) {
                        ways[i][j] = (ways[i][j]+pairs) % mod;
                    }
                }
            }
        }
        System.out.println(cost[0][n-1]+" "+ways[0][n-1]);
    }
}`,
  },
}]);
