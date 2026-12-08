import { defineTopics } from "./define.ts";

export const interviewCoveringWindow = defineTopics([{
  id: "minimum-covering-window",
  stage: 14,
  title: "Interview drill: shortest window covering a multiset",
  objective: "Use a sliding window with deficits to cover required characters, including duplicates.",
  prerequisites: "Variable-size sliding windows and frequency arrays.",
  analogy: "Find the shortest section of a conveyor belt that contains every item on a shopping list, including double orders.",
  explanation: "Keep the required count minus the current window count for each letter. A positive balance is a shortage, and a negative one is a surplus. Track the total number of missing occurrences. Expand the right edge until nothing is missing, then shrink from the left while the window remains valid. Record each valid window before removing its leftmost character.",
  invariant: "For every letter, the balance equals its target count minus its window count. The missing counter equals the sum of positive balances, so zero exactly characterizes a valid window.",
  pseudocode: "balance = counts of target; missing = target length\nfor each right:\n  if balance[s[right]] > 0: missing -= 1\n  decrement balance[s[right]]\n  while missing == 0:\n    record the window if strictly shorter\n    increment balance[s[left]]\n    if balance[s[left]] > 0: missing += 1\n    advance left",
  time: "O(n + m) time for source length n and target length m",
  space: "O(1) auxiliary search space for the fixed 26-letter alphabet, besides the input strings",
  trace: [
    ["Source cababca, target aac", "The window needs two occurrences of a and one c."],
    ["At index 3, window caba is valid", "Record start zero and length four. Removing c makes it invalid."],
    ["At index 5, window ababc is valid", "Removing the leftmost a leaves only one a, so the window becomes invalid again."],
    ["At index 6, window abca also has length four", "The earlier length-four window remains the answer because ties favor the earliest start."],
  ],
  misconception: "Counting distinct required letters can treat one a as sufficient even when the target needs two.",
  debug: "Check a source that contains every distinct target letter but too few copies of one.",
  fill: "Why do you update the best answer before removing the leftmost character?",
  edgeCases: ["A one-character target needs the first matching character.", "A target can be impossible even when every distinct letter appears.", "Equal-length windows are resolved by the earliest start."],
  revision: "Explain how each pointer moving forward limits the total work, despite the nested loop.",
  further: "Use a map instead of a fixed array if the alphabet cannot be bounded.",
  quiz: {
    question: "The target is aab. Does a window containing one a and three b characters qualify?",
    answers: ["Yes, because both letters appear", "No, it is missing one a", "Yes, because it is longer than the target"],
    correct: 1,
    feedback: "The balance for a is still one. Extra b characters cannot fill that shortage.",
  },
  practice: {
    title: "Find the shortest log segment containing the required tags",
    description: "Each lowercase letter denotes a tag. Find the shortest contiguous segment of the source that contains every occurrence required by the target.",
    format: "Read the source and target as two whitespace-delimited strings. Print zero-based start and length. Break ties by earliest start. Print -1 if no segment covers the target.",
    constraints: "Both strings contain 1 to 5000 lowercase ASCII letters.",
    input: "adobecodebanc\nabc\n",
    output: "9 4\n",
    hints: ["Keep the remaining number of required occurrences, including duplicates.", "Once the window covers the target, repeatedly shrink it until the next removal breaks coverage."],
  },
  code: {
    c: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char source[5001], target[5001];
    int balance[26] = {0};
    if (scanf("%5000s%5000s", source, target) != 2) return 0;
    int n = (int)strlen(source), missing = (int)strlen(target);
    for (int i = 0; target[i]; i++) balance[target[i] - 'a']++;
    int left = 0, bestStart = 0, bestLength = n + 1;
    for (int right = 0; right < n; right++) {
        if (balance[source[right] - 'a']-- > 0) missing--;
        while (missing == 0) {
            int length = right - left + 1;
            if (length < bestLength) {
                bestStart = left;
                bestLength = length;
            }
            if (++balance[source[left++] - 'a'] > 0) missing++;
        }
    }
    if (bestLength > n) puts("-1");
    else printf("%d %d\n", bestStart, bestLength);
    return 0;
}`,
    python: `import sys

source, target = sys.stdin.buffer.read().split()
balance = [0] * 26
for letter in target:
    balance[letter - 97] += 1
missing = len(target)
left = best_start = 0
best_length = len(source) + 1
for right, letter in enumerate(source):
    index = letter - 97
    if balance[index] > 0:
        missing -= 1
    balance[index] -= 1
    while missing == 0:
        length = right - left + 1
        if length < best_length:
            best_start, best_length = left, length
        index = source[left] - 97
        balance[index] += 1
        left += 1
        if balance[index] > 0:
            missing += 1
if best_length > len(source):
    print(-1)
else:
    print(best_start, best_length)`,
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String source = in.next(), target = in.next();
        int[] balance = new int[26];
        for (int i = 0; i < target.length(); i++) balance[target.charAt(i) - 'a']++;
        int missing = target.length(), left = 0, bestStart = 0;
        int bestLength = source.length() + 1;
        for (int right = 0; right < source.length(); right++) {
            if (balance[source.charAt(right) - 'a']-- > 0) missing--;
            while (missing == 0) {
                int length = right - left + 1;
                if (length < bestLength) {
                    bestStart = left;
                    bestLength = length;
                }
                if (++balance[source.charAt(left++) - 'a'] > 0) missing++;
            }
        }
        if (bestLength > source.length()) System.out.println(-1);
        else System.out.println(bestStart + " " + bestLength);
    }
}`,
  },
}]);
