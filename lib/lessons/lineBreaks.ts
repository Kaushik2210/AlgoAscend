import { defineTopics } from "./define.ts";

export const lineBreaks = defineTopics([{
  id:"line-break-cost",stage:14,minutes:30,
  title:"Coding mock: Choose the line breaks",
  objective:"Minimize squared blank space by trying every feasible first line and reusing the best remaining paragraph.",
  prerequisites:"Suffix DP, nested loops and prefix or running sums.",
  analogy:"A typesetter can squeeze another word onto a line, but that may leave a large gap on the next line. Judge each break by how the rest of the page will look.",
  explanation:"Let cost[i] be the smallest total penalty for words starting at i. Grow one candidate line from i through j, adding one space between consecutive words. Stop once the line exceeds the width. Pay the square of unused width, except on the last line, and add cost[j+1]. Work backward so every candidate suffix has already been solved.",
  invariant:"Every layout has a first line ending at some feasible j. Replacing everything after it with an optimal suffix preserves the first line and cannot raise its cost. Trying each feasible j therefore includes an optimal layout. The empty suffix costs zero.",
  pseudocode:"cost[n] = 0\nfor i from n−1 down to 0:\n  cost[i] = infinity, used = 0\n  for j from i to n−1:\n    grow used by word[j] and any separating space\n    if used > width: break\n    penalty = 0 if j is last else (width − used)²\n    minimize cost[i] with penalty + cost[j+1]\nreturn cost[0]",
  time:"O(n²) worst case with constant work per possible line ending",
  space:"O(n) for word lengths and suffix penalties",
  trace:[
    ["Width 6 · lengths 3, 2, 2, 5","The columns identify the first word still to place. Start with cost zero after the final word. Leave exactly one space between words on a line."],
    ["Words 3 and 4 · cost 16","Word 4 fits on the last line for free. Word 3 cannot join it because 2 + 1 + 5 exceeds 6. Its own line leaves four blanks, costing 16."],
    ["Start at word 2 · cost 1","Place words 2 and 3 together. They use 2 + 1 + 2 = 5 spaces, costing 1. The last word uses the free final line. Splitting the two short words would cost 16 + 16."],
    ["Start at word 1 · cost 10","Packing words 1 and 2 fills a line but leaves a suffix costing 16. A break after word 1 leaves three blanks, costing 9. Add the remaining 1 for a better total of 10."],
  ],
  misconception:"Filling each line as tightly as possible ignores how expensive the next line can become.",
  debug:"A single word shorter than the width must still score zero. The exemption belongs to every line that ends at the last word.",
  fill:"Which suffix entry supplies the rest of the cost when the first line ends at word j?",
  edgeCases:["The final line is free even when short.","An exact fit has zero penalty.","A space is charged only between words on the same line."],
  revision:"Reconstruct the example’s lines and compare their total against the layout that packs the first line.",
  further:"Store the chosen j for every i and output the end positions of the optimal lines.",
  quiz:{question:"A nonfinal line has width 8 and words of lengths 3 and 2. What penalty does it incur?",answers:["4","9","0"],correct:0,feedback:"The separator uses one column, so six columns are used. Two blanks squared cost four."},
  practice:{
    title:"Lay out the paragraph",
    description:"Place all words in order on nonempty lines of width at most W. Never split a word. Use one space between neighboring words on a line. Each line except the last costs the square of its unused width. Find the minimum total penalty.",
    format:"Read n W followed by n integer word lengths in order. Print the minimum penalty.",
    constraints:"1 ≤ n ≤ 300, 1 ≤ W ≤ 1000. Each word length is between 1 and W.",
    input:"4 6\n3 2 2 5\n",output:"10\n",
    hints:["Fix the end of the current line and ask which suffix remains.","Fill suffix costs backward. The final line has no penalty regardless of its unused width."],
  },
  code:{
    c:String.raw`#include <stdio.h>
int main(void) {
    int n, width, word[300], cost[301];
    if (scanf("%d%d", &n, &width) != 2) return 1;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &word[i]) != 1) return 1;
    cost[n] = 0;
    for (int i = n-1; i >= 0; i--) {
        int used = 0;
        cost[i] = 1000000000;
        for (int j = i; j < n; j++) {
            used += word[j] + (j > i);
            if (used > width) break;
            int blank = width - used;
            int penalty = j == n-1 ? 0 : blank * blank;
            int total = penalty + cost[j+1];
            if (total < cost[i]) cost[i] = total;
        }
    }
    printf("%d\n", cost[0]);
    return 0;
}`,
    python:String.raw`import sys

n, width, *word = map(int, sys.stdin.read().split())
cost = [float('inf')] * n + [0]
for i in reversed(range(n)):
    used = 0
    for j in range(i, n):
        used += word[j] + (1 if j > i else 0)
        if used > width:
            break
        penalty = 0 if j == n-1 else (width - used) ** 2
        cost[i] = min(cost[i], penalty + cost[j+1])
print(cost[0])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), width = in.nextInt();
        int[] word = new int[n], cost = new int[n+1];
        for (int i = 0; i < n; i++) word[i] = in.nextInt();
        for (int i = n-1; i >= 0; i--) {
            int used = 0;
            cost[i] = Integer.MAX_VALUE;
            for (int j = i; j < n; j++) {
                used += word[j] + (j > i ? 1 : 0);
                if (used > width) break;
                int blank = width - used;
                int penalty = j == n-1 ? 0 : blank * blank;
                cost[i] = Math.min(cost[i], penalty + cost[j+1]);
            }
        }
        System.out.println(cost[0]);
    }
}`,
  },
}]);
