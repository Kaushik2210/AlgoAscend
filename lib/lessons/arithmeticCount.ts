import { defineTopics } from "./define.ts";

export const arithmeticCount = defineTopics([{
  id:"arithmetic-subsequences",stage:9,minutes:19,
  title:"Arithmetic subsequences by difference",
  objective:"Count index sequences of length at least three by extending shorter sequences with a common signed step.",
  prerequisites:"Subsequences, pairs of indices and two-dimensional counting DP.",
  analogy:"A pair of notes establishes a pitch change. A third note scores only when it continues that change, but every pair can start a new tune.",
  explanation:"For each ending index i and difference d, store the number of arithmetic subsequences of length at least two ending there. For j before i, set d = a[i] − a[j]. Every sequence ending at j with this difference extends to i. Add that count to the answer and add the count plus one to the table. The extra one is the new pair j, i.",
  invariant:"Every qualifying subsequence has a unique last pair of indices. Removing its last index leaves a stored sequence with the same difference. This counts each qualifying sequence exactly once. The fresh pair belongs in the table because it can be extended later.",
  pseudocode:"answer = 0\nfor i from 0 to n−1:\n  for j before i:\n    d = a[i] − a[j]\n    extensions = ways[j][d]\n    ways[i][d] += extensions + 1\n    answer += extensions\nreturn answer",
  time:"O(n² + nD) for all index pairs and initialization of D difference slots per index",
  space:"O(nD) with D = 201 for signed differences from −100 through 100",
  trace:[
    ["Read 2 · total 0","The example is 2, 4, 6, 8. Each column identifies an ending position by its value. The first value has no predecessor. The bottom row counts qualifying subsequences seen so far."],
    ["Read 4 · total 0","Store the pair 2, 4 under difference +2. It sets a step but has only two terms, so the total stays zero."],
    ["Read 6 · total 1","Extend 2, 4 to get 2, 4, 6. Also store the pairs 4, 6 and 2, 6. There are now two sequences ending at 6 with step +2 and one with step +4."],
    ["Read 8 · total 3","The +2 sequences ending at 6 extend to 4, 6, 8 and 2, 4, 6, 8. The other differences create pairs only. These two new results join the earlier triple."],
  ],
  misconception:"Adding the fresh pair to the answer counts sequences that have yet to reach length three.",
  debug:"Four equal values yield four triples and one length-four sequence. A table indexed by value alone can lose the distinction between positions.",
  fill:"Why is one added to the table update but omitted from the answer update?",
  edgeCases:["Equal values have difference zero.","A decreasing progression has a negative difference.","Fewer than three terms cannot score."],
  revision:"Separate the two roles of a pair. It finishes earlier sequences and starts one new sequence.",
  further:"Replace the fixed difference range with a dictionary per index to support larger values.",
  quiz:{question:"Three stored sequences at j share the required difference. What gets added to ways[i] for this difference?",answers:["1","3","4"],correct:2,feedback:"All three sequences extend. The pair j, i contributes one more stored sequence."},
  practice:{
    title:"Count constant-step selections",
    description:"Choose at least three strictly increasing indices whose selected values have equal consecutive differences. Count all such index sequences. Selections using different positions count separately.",
    format:"Read n followed by n integers in their original order. Print the exact count.",
    constraints:"1 ≤ n ≤ 45 and −50 ≤ a[i] ≤ 50. Use 64-bit counts in C and Java.",
    input:"4\n2 4 6 8\n",output:"3\n",
    hints:["Store pairs as possible beginnings of longer selections.","Shift differences by 100 to index a table. Add only extensions to the final count."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static long long ways[45][201];
int main(void) {
    int n, a[45];
    long long answer = 0;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
        for (int j = 0; j < i; j++) {
            int slot = a[i] - a[j] + 100;
            long long extend = ways[j][slot];
            ways[i][slot] += extend + 1;
            answer += extend;
        }
    }
    printf("%lld\n", answer);
    return 0;
}`,
    python:String.raw`import sys

n, *a = map(int, sys.stdin.read().split())
ways = [[0] * 201 for _ in range(n)]
answer = 0
for i in range(n):
    for j in range(i):
        slot = a[i] - a[j] + 100
        extend = ways[j][slot]
        ways[i][slot] += extend + 1
        answer += extend
print(answer)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        long[][] ways = new long[n][201];
        long answer = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            for (int j = 0; j < i; j++) {
                int slot = a[i] - a[j] + 100;
                long extend = ways[j][slot];
                ways[i][slot] += extend + 1;
                answer += extend;
            }
        }
        System.out.println(answer);
    }
}`,
  },
}]);
