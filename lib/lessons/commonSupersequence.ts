import { defineTopics } from "./define.ts";

export const commonSupersequence = defineTopics([{
  id:"shortest-common-supersequence",stage:9,minutes:19,
  title:"Reconstruct a shortest common supersequence",
  objective:"Build the alphabetically first shortest string that contains both inputs as subsequences.",
  prerequisites:"Subsequences, two-dimensional DP and lexicographic order.",
  analogy:"Combine two queues of requests while respecting the order of each. If both fronts ask for the same thing, one action can satisfy both.",
  explanation:"Let length[i][j] be the shortest output length for the suffixes beginning at i and j. Copy the other suffix if one is empty. Equal heads share one output letter and advance both indices. For different heads, advance the side leaving the shorter remaining solution. If the lengths tie, choose the smaller letter. Fill lengths backward and then reconstruct from the top left.",
  invariant:"An optimal answer starts with a current head because any other first letter could be removed. Equal heads can both use that first letter. For different heads, the shorter child yields the shorter answer. If lengths tie, the first differing letter alone determines alphabetical order. The rule therefore gives the smallest optimal suffix at every step.",
  pseudocode:"initialize last row and column to remaining lengths\nfill from bottom right toward top left:\n  if heads match: take 1 + diagonal\n  else: take 1 + min(below, right)\nwalk from (0,0), emitting the chosen head\non equal child lengths choose the smaller head\nappend any remaining suffix",
  time:"O(n × m + n + m) to fill the table and emit the result",
  space:"O(n × m + n + m) for lengths and the output",
  trace:[
    ["Inputs ab and ac · fill the borders","Rows are remaining parts of ab and columns are remaining parts of ac. If the second input is exhausted, the column marked ∅ tells us how many letters of the first are left."],
    ["Suffixes b and c · length 2","Either bc or cb fits. Both have length 2. For reconstruction we prefer bc because b is earlier in the alphabet."],
    ["Different heads · length 3","Combining ab with c needs three letters. Combining b with ac also needs three. Each option contributes one current head plus two more letters."],
    ["Shared head a · result abc","Emit a once and move diagonally to b and c. Take b on the tie and copy the remaining c. The result abc contains ab at positions 1, 2 and ac at positions 1, 3."],
  ],
  misconception:"Choosing the smaller head before checking lengths can produce a longer string. With ba and a, sharing the later a gives ba.",
  debug:"Test ab and ba. The shortest length is 3, and aba comes before bab.",
  fill:"When both heads match, why can the same output position serve both inputs?",
  edgeCases:["Identical inputs need only one copy.","If one string is a subsequence of the other, the longer string suffices.","A tie must compare letters independently of input order."],
  revision:"Show why the reconstructed string is shortest first, then explain how the tie rule chooses among shortest strings.",
  further:"Compute just the length with rolling rows and identify which information reconstruction needs.",
  quiz:{question:"The next letters are z and a. Choosing z leaves two more characters, choosing a leaves three. Which goes first?",answers:["a","z","Either"],correct:1,feedback:"The z branch finishes in three letters total. The a branch needs four. Alphabetical order only resolves equal lengths."},
  practice:{
    title:"Merge two ordered messages",
    description:"Produce a shortest string that contains both input strings as subsequences. A subsequence may skip letters but must preserve their order. Among shortest answers print the lexicographically smallest.",
    format:"Read two lowercase strings separated by whitespace. Print one merged string.",
    constraints:"Each input contains 1 to 150 lowercase English letters.",
    input:"ab\nac\n",output:"abc\n",
    hints:["Use suffix lengths so you can reconstruct from left to right.","When the next letters differ, compare the two remaining lengths before comparing letters."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>
static int len[151][151];
int main(void) {
    char a[151], b[151];
    if (scanf("%150s%150s", a, b) != 2) return 1;
    int n = (int)strlen(a), m = (int)strlen(b);
    for (int i = 0; i <= n; i++) len[i][m] = n-i;
    for (int j = 0; j <= m; j++) len[n][j] = m-j;
    for (int i = n-1; i >= 0; i--) {
        for (int j = m-1; j >= 0; j--) {
            int x = len[i+1][j], y = len[i][j+1];
            len[i][j] = 1 + (a[i] == b[j] ? len[i+1][j+1] : (x < y ? x : y));
        }
    }
    int i = 0, j = 0;
    while (i < n && j < m) {
        int x = len[i+1][j], y = len[i][j+1];
        if (a[i] == b[j]) { putchar(a[i++]); j++; }
        else if (x < y || (x == y && a[i] < b[j])) putchar(a[i++]);
        else putchar(b[j++]);
    }
    printf("%s%s\n", a+i, b+j);
    return 0;
}`,
    python:String.raw`import sys

a, b = sys.stdin.read().split()
n, m = len(a), len(b)
length = [[0] * (m+1) for _ in range(n+1)]
for i in range(n+1):
    length[i][m] = n-i
for j in range(m+1):
    length[n][j] = m-j
for i in reversed(range(n)):
    for j in reversed(range(m)):
        if a[i] == b[j]:
            length[i][j] = 1 + length[i+1][j+1]
        else:
            length[i][j] = 1 + min(length[i+1][j], length[i][j+1])
i = j = 0
out = []
while i < n and j < m:
    if a[i] == b[j]:
        out.append(a[i])
        i += 1
        j += 1
    elif (length[i+1][j], a[i]) < (length[i][j+1], b[j]):
        out.append(a[i])
        i += 1
    else:
        out.append(b[j])
        j += 1
print(''.join(out) + a[i:] + b[j:])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String a = in.next(), b = in.next();
        int n = a.length(), m = b.length();
        int[][] len = new int[n+1][m+1];
        for (int i = 0; i <= n; i++) len[i][m] = n-i;
        for (int j = 0; j <= m; j++) len[n][j] = m-j;
        for (int i = n-1; i >= 0; i--)
            for (int j = m-1; j >= 0; j--)
                len[i][j] = 1 + (a.charAt(i) == b.charAt(j) ? len[i+1][j+1]
                                      : Math.min(len[i+1][j], len[i][j+1]));
        StringBuilder out = new StringBuilder();
        int i = 0, j = 0;
        while (i < n && j < m) {
            int x = len[i+1][j], y = len[i][j+1];
            char p = a.charAt(i), q = b.charAt(j);
            if (p == q) { out.append(p); i++; j++; }
            else if (x < y || (x == y && p < q)) { out.append(p); i++; }
            else { out.append(q); j++; }
        }
        System.out.println(out.append(a.substring(i)).append(b.substring(j)));
    }
}`,
  },
}]);
