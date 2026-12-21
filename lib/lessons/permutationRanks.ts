import { defineTopics } from "./define.ts";

export const permutationRanks = defineTopics([{
  id:"permutation-ranks",stage:9,minutes:19,
  title:"Permutation ranks and inequality patterns",
  objective:"Count permutations that follow a sequence of rises and falls using one running sum per row.",
  prerequisites:"Prefix sums, permutations and rolling DP rows.",
  analogy:"Add a runner to a race result. If the newcomer takes third place, everyone formerly third or lower moves down one place. Their order stays the same.",
  explanation:"Let dp[r] count valid permutations of the current length whose last value has rank r, starting at one for the smallest. Append a value of rank j by increasing every old value at least j by one. A rise accepts old ranks below j. A fall accepts ranks at least j, including equality because that old value moves up. Scan forward for a rise and backward for a fall.",
  invariant:"Deleting the last value and compressing the remaining ranks recovers exactly one shorter permutation. Conversely, inserting a fixed last rank preserves all previous comparisons. The eligible predecessor ranks form a prefix or suffix, and their counts can be added without duplication.",
  pseudocode:"dp = [1]\nfor sign in pattern:\n  rise: new[j] = sum of dp[r] for r < j\n  fall: new[j] = sum of dp[r] for r ≥ j\n  compute all sums in one directional scan\n  dp = new\nreturn sum(dp) modulo M",
  time:"O(n²) for n positions, using one scan for each sign",
  space:"O(n) for two rows of counts",
  trace:[
    ["One position · [1]","The single permutation 1 has last rank one. A dash marks a rank that cannot exist yet."],
    ["Rise · [0, 1]","The first sign is <. Rank one has no smaller predecessor. Rank two can follow the singleton, giving 12."],
    ["Fall · [1, 1, 0]","For <>, append rank one to 12 to get 231 or rank two to get 132. In the second case the old two moves to three. Pin the last row to inspect its first value."],
    ["Rise · [0, 1, 2, 2]","For <><, rank three accepts both previous ranks one and two. Rank four also accepts both. Summing all four endings gives five."],
  ],
  misconception:"Using only old ranks strictly above j for a fall loses the former rank j, which becomes j + 1 during insertion.",
  debug:"A row for an all-rising pattern should have just one nonzero entry at its right edge. All falls give its mirror image.",
  fill:"Why does inserting a new last rank preserve the earlier signs?",
  edgeCases:["One sign has one solution.","A fall cannot end at the largest rank.","Reduce after each addition to avoid overflow."],
  revision:"Reverse every sign in <><. Check that the last row is mirrored.",
  further:"Support a wildcard sign by allowing every previous rank. Explain why every new cell then gets the previous row sum.",
  quiz:{question:"You append rank 2 after a fall sign. Can a prefix ending at old rank 2 contribute?",answers:["No","Only at length two","Yes"],correct:2,feedback:"The old two becomes three after insertion, so the last comparison is 3 > 2."},
  practice:{
    title:"Arrange the rises and falls",
    description:"For a sign string of length n−1, count permutations of 1 through n whose adjacent comparisons match every sign. For example, 132 follows <>.",
    format:"Read a nonempty string of < and > signs. Print the number of valid permutations modulo 1000000007.",
    constraints:"2 ≤ n ≤ 1000. There are no spaces between signs.",
    input:"<><\n",output:"5\n",
    hints:["Only the relative rank of the last value determines which next ranks are legal.","Start the running sum at zero. For a fall, fill the new row from the largest rank down."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define MOD 1000000007
int main(void) {
    char signs[1000];
    int dp[1000] = {1}, next[1000], n = 1;
    if (scanf("%999s", signs) != 1) return 1;
    for (int i = 0; signs[i]; i++) {
        int sum = 0;
        if (signs[i] == '<') {
            next[0] = 0;
            for (int j = 0; j < n; j++) {
                sum = (sum+dp[j])%MOD;
                next[j+1] = sum;
            }
        } else {
            next[n] = 0;
            for (int j = n-1; j >= 0; j--) {
                sum = (sum+dp[j])%MOD;
                next[j] = sum;
            }
        }
        n++;
        for (int j = 0; j < n; j++) dp[j] = next[j];
    }
    int answer = 0;
    for (int j = 0; j < n; j++) answer = (answer+dp[j])%MOD;
    printf("%d\n", answer);
    return 0;
}`,
    python:String.raw`mod = 1000000007
dp = [1]
for sign in input().strip():
    n = len(dp)
    row = [0] * (n+1)
    total = 0
    if sign == '<':
        for j in range(n):
            total = (total+dp[j]) % mod
            row[j+1] = total
    else:
        for j in reversed(range(n)):
            total = (total+dp[j]) % mod
            row[j] = total
    dp = row
print(sum(dp) % mod)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        int mod = 1000000007;
        int[] dp = {1};
        for (char sign : new Scanner(System.in).next().toCharArray()) {
            int n = dp.length, sum = 0;
            int[] row = new int[n+1];
            if (sign == '<') {
                for (int j = 0; j < n; j++) {
                    sum = (sum+dp[j])%mod;
                    row[j+1] = sum;
                }
            } else {
                for (int j = n-1; j >= 0; j--) {
                    sum = (sum+dp[j])%mod;
                    row[j] = sum;
                }
            }
            dp = row;
        }
        int answer = 0;
        for (int x : dp) answer = (answer+x)%mod;
        System.out.println(answer);
    }
}`,
  },
}]);
