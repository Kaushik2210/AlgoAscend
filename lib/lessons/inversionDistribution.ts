import { defineTopics } from "./define.ts";

export const inversionDistribution = defineTopics([{
  id:"inversion-distribution",stage:9,minutes:19,
  title:"Count permutations by inversion total",
  objective:"Count arrangements with exactly k inverted pairs by inserting each new maximum into a smaller permutation.",
  prerequisites:"Permutations, counting DP and sliding sums.",
  analogy:"Place the tallest player into a line. Every shorter player to their right makes one new pair with the taller player in front.",
  explanation:"An inversion is a pair of positions i < j with a[i] > a[j]. Insert the next maximum x with d elements to its right. It creates exactly d inversions, where d ranges from 0 to x−1. To obtain j inversions sum previous counts from max(0,j−x+1) through j. Slide that window one column at a time.",
  invariant:"Deleting the largest value from any permutation uniquely recovers the earlier permutation and the insertion gap. All old pairs keep their relative order. The gap choices therefore partition the new arrangements by the number of added inversions, counting each exactly once.",
  pseudocode:"prev[0] = 1, other counts = 0\nfor x from 1 through n:\n  sum = 0\n  for j from 0 through k:\n    add prev[j]\n    if j ≥ x: subtract prev[j−x]\n    row[j] = sum modulo M\n  swap prev and row\nreturn prev[k]",
  time:"O(n × (k + 1)) with a rolling sum",
  space:"O(k + 1) for two count rows",
  trace:[
    ["Insert 1 · only zero inversions","The empty permutation has one arrangement. Inserting 1 in its sole gap gives the first row. We only need the columns up through our target of two."],
    ["Insert 2 · two gaps","Putting 2 last gives 12 with zero inversions. Putting it first gives 21 with one. No gap can reach two yet."],
    ["Insert 3 · counts 1, 2, 2","The arrangements with two inversions are 312 and 231. The first comes from 12 with two new inversions. The second comes from 21 with one new inversion."],
    ["Insert 4 · five ways to reach two","Start with two inversions and add zero, start with one and add one, or start with zero and add two. The three buckets contribute 2 + 2 + 1 = 5. Adding three would overshoot."],
  ],
  misconception:"The new maximum can create at most x−1 inversions. Keeping the column j−x in the window invents an extra insertion gap.",
  debug:"At n = 3 the full row is 1, 2, 2, 1. The sum is six, one for each permutation.",
  fill:"Which old column leaves the running sum as the window advances to target j while inserting x?",
  edgeCases:["Ascending order is the only zero-inversion case.","Descending order reaches n(n−1)/2.","Targets beyond that maximum have zero ways."],
  revision:"Insert 4 into 213 so it creates one more inversion. Explain why only one position works.",
  further:"Reverse each permutation to relate the count for k to the count for n(n−1)/2 − k.",
  quiz:{question:"Insert 5 with three existing values to its right. How many new inversions appear?",answers:["2","3","4"],correct:1,feedback:"All three values to its right are smaller than 5. Each creates exactly one new inversion."},
  practice:{
    title:"Arrange the lineup",
    description:"Count permutations of the integers 1 through n with exactly k pairs i < j for which the value at i exceeds the value at j. Return the count modulo 1000000007.",
    format:"Read n k. Print the count modulo 1000000007.",
    constraints:"1 ≤ n ≤ 100, 0 ≤ k ≤ 5000.",
    input:"4 2\n",output:"5\n",
    hints:["Remove n and record how many values followed it.","For size x, take a window of x previous counts. Drop the column j−x when it exists."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define MOD 1000000007
static int dp[2][5001];
int main(void) {
    int n, k;
    if (scanf("%d%d", &n, &k) != 2) return 1;
    dp[0][0] = 1;
    for (int x = 1; x <= n; x++) {
        int *prev = dp[(x-1)%2];
        long long sum = 0;
        for (int j = 0; j <= k; j++) {
            sum += prev[j];
            if (j >= x) sum -= prev[j-x];
            sum = (sum + MOD) % MOD;
            dp[x%2][j] = (int)sum;
        }
    }
    printf("%d\n", dp[n%2][k]);
    return 0;
}`,
    python:String.raw`n, k = map(int, input().split())
mod = 1000000007
prev = [1] + [0] * k
for x in range(1, n+1):
    row = [0] * (k+1)
    window = 0
    for j in range(k+1):
        window += prev[j]
        if j >= x:
            window -= prev[j-x]
        window %= mod
        row[j] = window
    prev = row
print(prev[k])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), k = in.nextInt(), mod = 1000000007;
        int[] prev = new int[k+1], row = new int[k+1];
        prev[0] = 1;
        for (int x = 1; x <= n; x++) {
            long sum = 0;
            for (int j = 0; j <= k; j++) {
                sum += prev[j];
                if (j >= x) sum -= prev[j-x];
                sum = (sum + mod) % mod;
                row[j] = (int)sum;
            }
            int[] tmp = prev;
            prev = row;
            row = tmp;
        }
        System.out.println(prev[k]);
    }
}`,
  },
}]);
