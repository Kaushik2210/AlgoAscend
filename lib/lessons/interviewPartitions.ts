import { defineTopics } from "./define.ts";

export const interviewPartitions = defineTopics([{
  id:"palindrome-cut-budget", stage:14, minutes:30,
  title:"Coding mock: palindrome cuts",
  objective:"Combine a palindrome table with prefix DP to minimize cuts between characters.",
  prerequisites:"Substrings, interval DP and prefix indexing.",
  analogy:"A label maker can print only text that reads the same in both directions. Cover the message with as few labels as possible, then count the seams.",
  explanation:"Let pieces[r] be the minimum number of palindrome pieces covering the first r characters. Start with pieces[0] = 0. At each right endpoint j, try every possible start i for the final piece. The substring is a palindrome when its ends agree and either its length is at most two or its interior is a palindrome. Then offer pieces[i] + 1 to pieces[j+1]. Subtract one from the final piece count to get cuts.",
  invariant:"Each partition has a final palindrome. Removing it leaves an already solved prefix. Conversely appending a valid palindrome to any optimal prefix gives a valid partition. Increasing j ensures the interior ending at j − 1 has already been tested.",
  pseudocode:"pieces[0] = 0\nfor each right endpoint j:\n  pieces[j+1] = j+1\n  for each i from 0 through j:\n    pal[i][j] = matching ends and (length ≤ 2 or pal[i+1][j−1])\n    if pal[i][j], minimize pieces[j+1] with pieces[i]+1\nreturn pieces[n]−1",
  time:"O(n²) for all start and end pairs",
  space:"O(n²) for palindrome flags and O(n) for prefix scores",
  trace:[
    ["Empty prefix · 0 pieces","The empty prefix is the base case. There are no labels yet."],
    ["a → 1 · aa → 1","Matching equal neighbors form one palindrome. Keep aa together."],
    ["aab → 2 · aabc → 3","At these endpoints the only possible final palindromes are single characters b and c."],
    ["aabcb → 2 pieces · 1 cut","The suffix bcb is a palindrome. Attach it to aa. Two pieces require one cut, between the second a and the first b."],
  ],
  misconception:"Always taking the longest available palindrome from the left can waste cuts. In aaba, taking aa first leaves b and a, while a | aba needs one cut.",
  debug:"For a whole palindrome the output must be zero. If you get one, check whether you printed the number of pieces.",
  fill:"Which prefix score belongs immediately before a final piece beginning at zero-based position i?",
  edgeCases:["A single character needs zero cuts.", "A length-two palindrome has no interior to read.", "A string of distinct letters needs n − 1 cuts."],
  revision:"Use inclusive indices for the palindrome flags and prefix lengths for the scores. Say out loud what each index measures.",
  further:"Record the last start position on each improvement to recover a minimum-cut partition.",
  quiz:{question:"A valid partition has four nonempty palindrome pieces. How many cuts did it use?",answers:["4","5","3"],correct:2,feedback:"A cut goes between neighboring pieces. Four pieces have three boundaries."},
  practice:{
    title:"Divide the message into palindromes",
    description:"Place cuts between letters so that each resulting nonempty substring reads the same forwards and backwards. Minimize the number of cuts without changing the order of the letters.",
    format:"Read one lowercase string and print the minimum number of cuts.",
    constraints:"The string contains 1 to 500 lowercase English letters.",
    input:"aabcb\n",output:"1\n",
    hints:["If the last piece starts at index i, which part remains?","Precompute whether the two ends match around an already palindromic interior. Convert pieces to cuts only at the end."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>

static int pal[500][500];

int main(void) {
    char s[501];
    int pieces[501] = {0};
    if (scanf("%500s", s) != 1) return 1;
    int n = (int)strlen(s);
    for (int j = 0; j < n; j++) {
        pieces[j + 1] = j + 1;
        for (int i = 0; i <= j; i++) {
            pal[i][j] = s[i] == s[j] && (j - i < 2 || pal[i + 1][j - 1]);
            if (pal[i][j] && pieces[i] + 1 < pieces[j + 1])
                pieces[j + 1] = pieces[i] + 1;
        }
    }
    printf("%d\n", pieces[n] - 1);
    return 0;
}`,
    python:String.raw`s = input().strip()
n = len(s)
pal = [[False] * n for _ in range(n)]
pieces = list(range(n + 1))
for j in range(n):
    for i in range(j + 1):
        pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i + 1][j - 1])
        if pal[i][j]:
            pieces[j + 1] = min(pieces[j + 1], pieces[i] + 1)
print(pieces[n] - 1)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        char[] s = new Scanner(System.in).next().toCharArray();
        int n = s.length;
        boolean[][] pal = new boolean[n][n];
        int[] pieces = new int[n + 1];
        for (int j = 0; j < n; j++) {
            pieces[j + 1] = j + 1;
            for (int i = 0; i <= j; i++) {
                pal[i][j] = s[i] == s[j] && (j - i < 2 || pal[i + 1][j - 1]);
                if (pal[i][j]) pieces[j + 1] = Math.min(pieces[j + 1], pieces[i] + 1);
            }
        }
        System.out.println(pieces[n] - 1);
    }
}`,
  },
}, {
  id:"target-sign-count", stage:14, minutes:30,
  title:"Coding mock: target sign assignments",
  objective:"Count all sign assignments that reach a target with a rolling table of signed sums.",
  prerequisites:"Counting DP, array offsets and 64-bit integers.",
  analogy:"At each fork a walker must choose left or right. A step of length zero stays put, but it still records a choice.",
  explanation:"Begin with one way to make zero using no numbers. For each value x, create a fresh table. Move every count at sum s to both s + x and s − x by addition. Zero sends both choices to the same entry, doubling the count there. Use the total of the input values as an offset to index negative sums.",
  invariant:"After i numbers, each sign sequence has contributed once to the cell for its sum. Every longer sequence ends with exactly one of two signs. Adding both contributions to a fresh layer counts every extension once, including those that land on the same sum.",
  pseudocode:"S = sum of the values\nif target is outside [−S, S], return 0\nways[0] = 1\nfor each x:\n  clear next\n  for each sum s with a nonzero count:\n    next[s+x] += ways[s]\n    next[s−x] += ways[s]\n  ways = next\nreturn ways[target]",
  time:"O(n × (S + 1)) with S equal to the sum of all values",
  space:"O(S + 1) auxiliary space for two rolling layers",
  trace:[
    ["No numbers · one empty assignment","There is exactly one way to have sum zero before choosing any signs."],
    ["After 1 · sums −1 and 1 each have one way","The first sign determines which side of zero the walk reaches."],
    ["After 0 · sums −1 and 1 each have two ways","At either position +0 and −0 give different assignments that reach the same sum."],
    ["After the final 1 · sums −2, 0, 2 have counts 2, 4, 2","The two ways at −1 can add 1. The two at 1 can subtract 1. Four assignments reach zero, and all eight assignments are accounted for."],
  ],
  misconception:"A set of reachable sums loses the number of ways. Writing into the current layer can reuse the same input more than once.",
  debug:"After processing i positions, the sum of all counts must equal 2 raised to i. Check this after every zero.",
  fill:"Why do two additions to the same destination remain necessary when x is zero?",
  edgeCases:["A target outside the sum range has zero ways.", "Repeated numbers are independent positions.", "Forty zeros give 2⁴⁰ assignments to zero, so use a 64-bit count."],
  revision:"Describe the empty assignment, then explain how each previous way splits into exactly two new assignments.",
  further:"Separate positive and negative positions to derive an equivalent subset-counting problem.",
  quiz:{question:"If three assignments currently reach sum 5, how many reach 5 immediately after processing a zero?",answers:["3","6","0"],correct:1,feedback:"Each of the three histories extends in two ways, +0 and −0."},
  practice:{
    title:"Count the signs that hit the target",
    description:"Place either + or − before every number, including the first. Count sign sequences whose signed sum equals the target. Positions are distinct, and +0 and −0 count separately.",
    format:"Read n and target, then n nonnegative integers. Print the exact number of sign sequences.",
    constraints:"1 ≤ n ≤ 40, 0 ≤ each value ≤ 10 and −1000 ≤ target ≤ 1000.",
    input:"3 0\n1 0 1\n",output:"4\n",
    hints:["Start with one empty assignment at sum zero.","Use a fresh row per number. Both signs contribute even when their destination cells coincide."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    int n, target, a[40], sum = 0;
    long long ways[2][801] = {{0}};
    if (scanf("%d%d", &n, &target) != 2) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
        sum += a[i];
    }
    if (target < -sum || target > sum) {
        puts("0");
        return 0;
    }
    ways[0][sum] = 1;
    for (int i = 0; i < n; i++) {
        long long *prev = ways[i % 2], *next = ways[(i + 1) % 2];
        memset(next, 0, (2 * sum + 1) * sizeof(*next));
        for (int j = 0; j <= 2 * sum; j++) {
            if (!prev[j]) continue;
            next[j + a[i]] += prev[j];
            next[j - a[i]] += prev[j];
        }
    }
    printf("%lld\n", ways[n % 2][sum + target]);
    return 0;
}`,
    python:String.raw`import sys

n, target, *values = map(int, sys.stdin.buffer.read().split())
offset = sum(values)
ways = [0] * (2 * offset + 1)
ways[offset] = 1
for x in values:
    current = [0] * len(ways)
    for j, count in enumerate(ways):
        if count:
            current[j + x] += count
            current[j - x] += count
    ways = current
print(ways[offset + target] if abs(target) <= offset else 0)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), target = in.nextInt(), sum = 0;
        int[] values = new int[n];
        for (int i = 0; i < n; i++) {
            values[i] = in.nextInt();
            sum += values[i];
        }
        long[] ways = new long[2 * sum + 1];
        ways[sum] = 1;
        for (int x : values) {
            long[] next = new long[ways.length];
            for (int j = 0; j < ways.length; j++) {
                if (ways[j] == 0) continue;
                next[j + x] += ways[j];
                next[j - x] += ways[j];
            }
            ways = next;
        }
        System.out.println(Math.abs(target) > sum ? 0 : ways[sum + target]);
    }
}`,
  },
}]);
