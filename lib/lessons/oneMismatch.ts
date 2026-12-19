import { defineTopics } from "./define.ts";

export const oneMismatch = defineTopics([{
  id:"one-mismatch-window",stage:14,minutes:30,
  title:"Coding mock: One mismatch allowed",
  objective:"Find the longest aligned pair of substrings with at most one differing character using two rolling suffix lengths.",
  prerequisites:"String indices, longest common substring and rolling rows.",
  analogy:"Slide two strips of letters past each other. You can circle one mismatch in a continuous stretch. A second mismatch forces the start to move past the first.",
  explanation:"At each pair of ending positions track the longest exact common suffix and the longest suffix with at most one mismatch. When letters agree, extend both diagonal lengths. When they differ, the exact length resets to zero. The tolerant length becomes one plus the previous exact length, since the new pair spends the only mismatch. Take the maximum over every alignment.",
  invariant:"A contiguous match ending at these positions can extend only the preceding diagonal pair. On a mismatch all preceding pairs must agree, so extending the longest exact suffix is both necessary and achievable. Updating columns from right to left keeps the previous row’s diagonal available.",
  pseudocode:"exact[0..m] = tolerant[0..m] = 0\nfor each letter in the first string:\n  for j from m down to 1:\n    if letters agree:\n      exact[j] = exact[j−1] + 1\n      tolerant[j] = tolerant[j−1] + 1\n    else:\n      tolerant[j] = exact[j−1] + 1\n      exact[j] = 0\n    maximize answer with tolerant[j]",
  time:"O(n × m) for all pairs of ending positions",
  space:"O(m) auxiliary space for the two rows indexed by the second string",
  trace:[
    ["Align abca and axca · a matches a","Follow the main diagonal of the full search. The table keeps its history so you can compare the two lengths. Both runs start at 1."],
    ["b versus x · exact 0, tolerant 2","The pair differs, so the exact suffix disappears. Spend the mismatch to extend the earlier exact a. The pair ab and ax now qualifies."],
    ["c versus c · exact 1, tolerant 3","Matching c starts a new exact run and extends the tolerant one. The mismatch between b and x is still part of the longer run."],
    ["a versus a · exact 2, tolerant 4","The exact suffix is ca. Allowing one mismatch covers both complete strings. No other alignment can beat the shorter string’s length of 4."],
  ],
  misconception:"Extending the previous tolerant length on a mismatch may accidentally allow two differing letters.",
  debug:"Compare abcde and axcye. The two mismatches are separated by c. The longest valid length is 3, never 5.",
  fill:"Why must the right-to-left update read column j−1 from the previous row?",
  edgeCases:["Identical strings can match without spending the mismatch.","Two nonempty strings always allow a length of at least one.","Optimal substrings may start at different offsets."],
  revision:"Give an alignment where the best pair ends before the last character and explain why the global maximum matters.",
  further:"Record both ending positions whenever the answer improves and print the corresponding substrings.",
  quiz:{question:"The previous diagonal has exact length 2 and tolerant length 5. The current letters differ. What is the new tolerant length?",answers:["1","3","6"],correct:1,feedback:"The new mismatch uses the entire budget. Only the previous two exact letters can precede it."},
  practice:{
    title:"Longest nearly identical blocks",
    description:"Choose one contiguous substring from each input string. They must have equal length and differ in at most one aligned position. Find the greatest possible length. The two starting indices may differ.",
    format:"Read two strings separated by whitespace. Print the maximum length.",
    constraints:"Both strings contain 1 to 500 lowercase English letters.",
    input:"abca\naxca\n",output:"4\n",
    hints:["Fix the ending indices. Only the previous diagonal can extend a contiguous block.","On a mismatch use the exact suffix directly before the new character pair."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>
int main(void) {
    char a[501], b[501];
    int exact[501] = {0}, tolerant[501] = {0}, best = 0;
    if (scanf("%500s%500s", a, b) != 2) return 1;
    int m = (int)strlen(b);
    for (int i = 0; a[i]; i++) {
        for (int j = m; j >= 1; j--) {
            if (a[i] == b[j-1]) {
                exact[j] = exact[j-1] + 1;
                tolerant[j] = tolerant[j-1] + 1;
            } else {
                tolerant[j] = exact[j-1] + 1;
                exact[j] = 0;
            }
            if (tolerant[j] > best) best = tolerant[j];
        }
    }
    printf("%d\n", best);
    return 0;
}`,
    python:String.raw`import sys

a, b = sys.stdin.read().split()
exact = [0] * (len(b) + 1)
tolerant = [0] * (len(b) + 1)
best = 0
for letter in a:
    for j in range(len(b), 0, -1):
        if letter == b[j-1]:
            exact[j] = exact[j-1] + 1
            tolerant[j] = tolerant[j-1] + 1
        else:
            tolerant[j] = exact[j-1] + 1
            exact[j] = 0
        best = max(best, tolerant[j])
print(best)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String a = in.next(), b = in.next();
        int m = b.length(), best = 0;
        int[] exact = new int[m+1], tolerant = new int[m+1];
        for (int i = 0; i < a.length(); i++) {
            for (int j = m; j >= 1; j--) {
                if (a.charAt(i) == b.charAt(j-1)) {
                    exact[j] = exact[j-1] + 1;
                    tolerant[j] = tolerant[j-1] + 1;
                } else {
                    tolerant[j] = exact[j-1] + 1;
                    exact[j] = 0;
                }
                best = Math.max(best, tolerant[j]);
            }
        }
        System.out.println(best);
    }
}`,
  },
}]);
