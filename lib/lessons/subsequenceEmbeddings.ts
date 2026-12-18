import { defineTopics } from "./define.ts";

export const subsequenceEmbeddings = defineTopics([{
  id:"subsequence-embeddings",stage:14,minutes:30,
  title:"Coding mock: Count subsequence embeddings",
  objective:"Count exactly how many increasing index sequences spell a target while using only one DP row.",
  prerequisites:"Subsequences, prefix DP, rolling arrays and 64-bit integers.",
  analogy:"Highlight letters on a printed page. Two highlights can spell the same word while marking different positions. Count the different sets of marks.",
  explanation:"After scanning a source prefix, ways[j] counts embeddings of the first j target letters. Skipping the next source letter keeps every existing embedding. If the letter matches target[j−1], append its index to each earlier embedding of length j−1. Visit j in descending order so a single source index is never selected twice.",
  invariant:"Every embedding either skips the current index or ends at that index. Those groups are disjoint and cover all possibilities. Descending updates read the previous prefix’s counts in both groups. The empty target always has exactly one embedding, the empty index sequence.",
  pseudocode:"ways[0] = 1, other entries = 0\nfor letter in source:\n  for j from target length down to 1:\n    if letter == target[j−1]:\n      ways[j] += ways[j−1]\nreturn ways[target length]",
  time:"O(n × m) for n source letters and m target letters",
  space:"O(m) auxiliary space for counts of target prefixes",
  trace:[
    ["Before reading · [1, 0, 0, 0]","Find bag in babgbag. The columns represent the empty prefix, b, ba and bag. Marking no letters gives exactly one empty embedding."],
    ["Read bab · [1, 2, 1, 0]","Either b starts a match. Only the first b can pair with the a we have seen so far. Keep one way to form ba."],
    ["Read babg · [1, 2, 1, 1]","The first g completes that one ba. Its index is now the end of one complete embedding."],
    ["Read babgba · [1, 3, 4, 1]","The third b gives three starts. The next a extends all three. Keep the earlier ba as well, so there are now four ways to form ba."],
    ["Read babgbag · [1, 3, 4, 5]","Skip the last g to retain the first complete match or use it to finish any of the four ba pairs. That makes 1 + 4 = 5."],
  ],
  misconception:"Updating left to right can reuse the same source letter for two adjacent equal target letters.",
  debug:"Try source a and target aa. After one character the row must be [1, 1, 0]. A final 1 exposes a forward update.",
  fill:"Which entry contributes new matches when the current letter equals target[j−1]?",
  edgeCases:["If the target is longer than the source the result is zero.","Identical strings have one complete embedding.","Sixty identical letters can produce counts beyond 32-bit range. Use signed 64-bit integers for counts up to 2⁶⁰."],
  revision:"Split the count according to whether an embedding uses the final source index. Explain why those cases cannot overlap.",
  further:"Precompute the target positions of each character in decreasing order and visit only matching positions.",
  quiz:{question:"How many ways can you mark aa inside aaa?",answers:["1","2","3"],correct:2,feedback:"The possible one-based pairs are (1, 2), (1, 3) and (2, 3). Equal letters still have distinct indices."},
  practice:{
    title:"Mark every hidden word",
    description:"Count the strictly increasing sequences of source indices whose letters spell the entire target. Two selections are different if any chosen index differs. Print the exact count without taking a modulus.",
    format:"Read the source string followed by the target string. Print one integer.",
    constraints:"Both strings contain 1 to 60 lowercase English letters. The result fits in a signed 64-bit integer.",
    input:"babgbag\nbag\n",output:"5\n",
    hints:["Begin with one way to match the empty target.","For each source letter, update matching target prefix lengths in decreasing order."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char source[61], target[61];
    long long ways[61] = {1};
    if (scanf("%60s%60s", source, target) != 2) return 1;
    int m = (int)strlen(target);
    for (int i = 0; source[i]; ++i) {
        for (int j = m; j >= 1; --j) {
            if (source[i] == target[j - 1]) ways[j] += ways[j - 1];
        }
    }
    printf("%lld\n", ways[m]);
    return 0;
}`,
    python:String.raw`import sys

source, target = sys.stdin.read().split()
ways = [1] + [0] * len(target)
for letter in source:
    for j in range(len(target), 0, -1):
        if letter == target[j - 1]:
            ways[j] += ways[j - 1]
print(ways[-1])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String source = in.next(), target = in.next();
        int m = target.length();
        long[] ways = new long[m + 1];
        ways[0] = 1;
        for (int i = 0; i < source.length(); ++i) {
            for (int j = m; j >= 1; --j) {
                if (source.charAt(i) == target.charAt(j - 1)) ways[j] += ways[j - 1];
            }
        }
        System.out.println(ways[m]);
    }
}`,
  },
}]);
