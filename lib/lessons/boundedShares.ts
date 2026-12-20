import { defineTopics } from "./define.ts";

export const boundedShares = defineTopics([{
  id:"bounded-distributions",stage:9,minutes:19,
  title:"Bounded distributions with a sliding sum",
  objective:"Count ways to split an exact total among people with individual limits in linear time per person.",
  prerequisites:"Counting DP, rolling arrays and sliding windows.",
  analogy:"A ticket desk hands out identical passes. A person with a limit of two can take zero, one or two. For each final total, look back at just those three earlier totals.",
  explanation:"Let prev[s] count distributions totaling s before the next person joins. With cap c, the new count for s is the sum of prev[t] for t from max(0,s−c) through s. Move right one column by adding prev[s] and dropping prev[s−c−1] when that index exists. Reduce the sum modulo 1,000,000,007 after every move.",
  invariant:"Giving the last person x items uniquely identifies a distribution of s−x items among earlier people. Different x give disjoint groups. Every valid x from zero through min(c,s) corresponds to exactly one column in the window. Its running sum therefore equals the full recurrence.",
  pseudocode:"prev[0] = 1, other entries = 0\nfor each cap c:\n  sum = 0\n  for s from 0 to target:\n    add prev[s]\n    if s > c: subtract prev[s−c−1]\n    next[s] = normalized sum modulo M\n  swap prev and next\nreturn prev[target]",
  time:"O(n × (T + 1)) for n people and target T",
  space:"O(T + 1) auxiliary space using two rows",
  trace:[
    ["Target 3 · caps 1, 2, 2","Columns count the total handed out. With nobody present, only zero is possible. Person A can take zero or one."],
    ["Add B · row 1, 2, 2, 1","B takes at most two. For total two, either A takes zero and B takes two, or each takes one. For total three they both have to take their maximum."],
    ["Add C · window for 2","C can take zero, one or two. To finish with two, the earlier totals can be 2, 1 or 0. Add 2 + 2 + 1 to get five. Pin the last column to watch the window move."],
    ["Slide to total 3 · five ways","Drop the 1 at total zero because C cannot take three. Add the 1 at total three because C can take zero. The running sum stays five even though its sources changed."],
  ],
  misconception:"Dropping column s−c too early loses the case where the new person takes exactly their cap.",
  debug:"Slide across a row with cap zero. Each new cell should copy its source. In C and Java, add the modulus before taking a negative remainder.",
  fill:"When the current total is s, which old column is the first one just outside the left edge?",
  edgeCases:["Target zero has one distribution.","Zero caps leave counts unchanged.","A target exceeding all caps combined is impossible."],
  revision:"Recompute the last row for C with cap one and name the column that drops out at each move.",
  further:"Adapt the method to minimum allowances by distributing each required amount first.",
  quiz:{question:"With cap 2, which previous totals contribute to total 5?",answers:["2, 3, 4","3, 4, 5","4, 5"],correct:1,feedback:"Taking two, one or zero items leaves three, four or five for the earlier people."},
  practice:{
    title:"Share the passes",
    description:"Distribute exactly T identical passes among n distinct people. Person i receives an integer from zero through their cap. Count the different allocations modulo 1000000007.",
    format:"Read n T and then n caps. Print the count modulo 1000000007.",
    constraints:"1 ≤ n ≤ 100, 0 ≤ T ≤ 10000, 0 ≤ each cap ≤ 10000.",
    input:"3 3\n1 2 2\n",output:"5\n",
    hints:["Group allocations by the amount the last person receives.","Slide a sum of cap + 1 previous counts. Keep the previous row unchanged until this row is complete."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define MOD 1000000007
static int a[10001], b[10001];
int main(void) {
    int n, t, *prev = a, *next = b;
    if (scanf("%d%d", &n, &t) != 2) return 1;
    prev[0] = 1;
    for (int i = 0; i < n; i++) {
        int cap;
        if (scanf("%d", &cap) != 1) return 1;
        long long sum = 0;
        for (int s = 0; s <= t; s++) {
            sum += prev[s];
            if (s > cap) sum -= prev[s-cap-1];
            sum = (sum + MOD) % MOD;
            next[s] = (int)sum;
        }
        int *tmp = prev;
        prev = next;
        next = tmp;
    }
    printf("%d\n", prev[t]);
    return 0;
}`,
    python:String.raw`import sys

mod = 1000000007
it = iter(map(int, sys.stdin.read().split()))
n, target = next(it), next(it)
prev = [1] + [0] * target
for cap in it:
    row = [0] * (target+1)
    window = 0
    for s in range(target+1):
        window += prev[s]
        if s > cap:
            window -= prev[s-cap-1]
        window %= mod
        row[s] = window
    prev = row
print(prev[target])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), target = in.nextInt();
        int mod = 1000000007;
        int[] prev = new int[target+1], row = new int[target+1];
        prev[0] = 1;
        for (int i = 0; i < n; i++) {
            int cap = in.nextInt();
            long sum = 0;
            for (int s = 0; s <= target; s++) {
                sum += prev[s];
                if (s > cap) sum -= prev[s-cap-1];
                sum = (sum + mod) % mod;
                row[s] = (int)sum;
            }
            int[] tmp = prev;
            prev = row;
            row = tmp;
        }
        System.out.println(prev[target]);
    }
}`,
  },
}]);
