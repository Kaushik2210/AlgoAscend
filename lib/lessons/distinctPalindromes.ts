import { defineTopics } from "./define.ts";

export const distinctPalindromes = defineTopics([{
  id:"distinct-palindromes",stage:9,minutes:19,
  title:"Distinct palindromes by outer letter",
  objective:"Count palindromic subsequences once per spelling when different index choices produce the same word.",
  prerequisites:"Interval DP, subsequences and modular addition.",
  analogy:"Sort palindrome cards by their first letter. The B pile reserves two places for B and BB. Every longer card reveals a smaller palindrome when its two ends come off.",
  explanation:"Let dp[l][r] count different nonempty palindrome strings in the inclusive interval. For each possible outer letter, find its first and last occurrence inside the interval. A present letter contributes its singleton. Two or more occurrences also contribute the pair and each nonempty palindrome strictly inside the widest pair, wrapped in that letter.",
  invariant:"A palindrome beginning with B ends with B. Moving its chosen endpoints to the earliest and latest available B preserves every letter inside. Thus the widest pair captures every possible middle. Wrapping distinct middles produces distinct words, and different outer letters give disjoint groups.",
  pseudocode:"for l from right to left:\n  reset first and last occurrences\n  for r from l to the end:\n    record s[r]\n    for each present letter c:\n      add 1 for c\n      if first[c] < last[c]: add 1 + dp[first[c]+1][last[c]−1]\n    store the total modulo M",
  time:"O(4n²) for four possible outer letters and all intervals",
  space:"O(n²) for interval counts, with empty intervals worth zero",
  trace:[
    ["C · one spelling","The example BCCB uses only B and C, so the table shows those two outer letters. One C contributes exactly one word."],
    ["CC · two spellings","Each position can spell C. Count that word once. Using both positions adds CC. There is no nonempty middle."],
    ["BCC · three spellings","B occurs once. Its column gets one. The C column still contains C and CC. For the full word, use the CC row as the middle of the two B letters."],
    ["BCCB · six spellings","The B pile has B, BB, BCB and BCCB. The C pile still has C and CC. Pin the final total to see where these counts combine."],
  ],
  misconception:"Summing over all matching endpoint pairs can count a word repeatedly. One widest pair per outer letter suffices.",
  debug:"On identical letters the answer equals the interval length. An empty middle contributes zero nonempty words.",
  fill:"Why can moving matching endpoints farther apart never invalidate a previously legal middle?",
  edgeCases:["One character contributes one.","Adjacent equal endpoints add a pair.","An absent letter contributes nothing."],
  revision:"List the distinct palindrome words of ABABA, then group them by outer letter.",
  further:"Adapt the loop to lowercase English letters and explain how alphabet size affects runtime.",
  quiz:{question:"How many distinct nonempty palindromes can AAA spell?",answers:["7","3","4"],correct:1,feedback:"The words are A, AA and AAA. Seven counts the different choices of positions."},
  practice:{
    title:"One copy of each palindrome",
    description:"Delete any number of letters without changing the order of the remaining letters. Count the different nonempty palindrome strings that can result. Equal spellings count once.",
    format:"Read one string. Print the count modulo 1000000007.",
    constraints:"1 ≤ length ≤ 500. Every character is A, B, C or D.",
    input:"BCCB\n",output:"6\n",
    hints:["Organize the answer by the outermost letter.","With two matching endpoints, count the empty middle once for the pair and use a smaller interval for the nonempty middles."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>
static int dp[500][500];
int main(void) {
    char s[501];
    if (scanf("%500s",s) != 1) return 1;
    int n = (int)strlen(s);
    for (int l = n-1; l >= 0; l--) {
        int first[4] = {-1,-1,-1,-1}, last[4] = {0};
        for (int r = l; r < n; r++) {
            int x = s[r]-'A';
            if (first[x] == -1) first[x] = r;
            last[x] = r;
            long long sum = 0;
            for (int c = 0; c < 4; c++) {
                int a = first[c], b = last[c];
                if (a < 0) continue;
                sum++;
                if (a < b) sum += 1 + dp[a+1][b-1];
            }
            dp[l][r] = (int)(sum%1000000007);
        }
    }
    printf("%d\n",dp[0][n-1]);
    return 0;
}`,
    python:String.raw`s = input().strip()
n = len(s)
dp = [[0]*n for _ in range(n)]
for l in reversed(range(n)):
    first, last = {}, {}
    for r in range(l,n):
        first.setdefault(s[r],r)
        last[s[r]] = r
        total = len(first)
        for c, a in first.items():
            b = last[c]
            if a < b:
                total += 1 + dp[a+1][b-1]
        dp[l][r] = total % 1000000007
print(dp[0][n-1])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        String s = new Scanner(System.in).next();
        int n = s.length();
        int[][] dp = new int[n][n];
        for (int l = n-1; l >= 0; l--) {
            int[] first = new int[4], last = new int[4];
            Arrays.fill(first,-1);
            for (int r = l; r < n; r++) {
                int x = s.charAt(r)-'A';
                if (first[x] == -1) first[x] = r;
                last[x] = r;
                long sum = 0;
                for (int c = 0; c < 4; c++) {
                    int a = first[c], b = last[c];
                    if (a < 0) continue;
                    sum++;
                    if (a < b) sum += 1 + dp[a+1][b-1];
                }
                dp[l][r] = (int)(sum%1000000007);
            }
        }
        System.out.println(dp[0][n-1]);
    }
}`,
  },
}]);
