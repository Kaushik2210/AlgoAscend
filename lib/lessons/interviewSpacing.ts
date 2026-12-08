import { defineTopics } from "./define.ts";

export const interviewSpacing = defineTopics([{
  id: "maximize-minimum-spacing",
  stage: 14,
  title: "Interview drill: maximize the minimum spacing",
  objective: "Turn a placement optimization into a last-feasible binary search.",
  prerequisites: "Sorted arrays, greedy choices, and binary search on the answer.",
  analogy: "Place sensors along a trail so the closest pair is as far apart as possible.",
  explanation: "For a proposed distance, choose the leftmost site and then take each earliest eligible site. Compared with any feasible placement, the greedy choice for each sensor is at or to the left of the corresponding choice, leaving at least as much room for later sensors. If a distance works, every smaller distance works too. Search for the largest working distance.",
  invariant: "The best distance stays in [low, high], and low is feasible. An upper midpoint ensures that the interval shrinks even when only two candidates remain.",
  pseudocode: "low = 0, high = last - first\nwhile low < high:\n  mid = low + (high - low + 1) // 2\n  if greedy_count(mid) >= k: low = mid\n  else: high = mid - 1\nprint low",
  time: "O(n log(D + 1)) time when D is the span of the sorted sites",
  space: "O(n) for the site positions and O(1) additional search space",
  trace: [
    ["Sites [0, 2, 5, 9, 10], k = 3", "Distance zero is always possible. The whole trail spans ten."],
    ["Distance 5 works: 0, 5, 10", "Keep five as the feasible lower bound."],
    ["Distances 8, then 6 fail", "At distance six, the second sensor goes at nine and there is no room for the third."],
    ["Answer: 5", "A feasible placement exists at five, while six and all larger distances fail."],
  ],
  misconception: "The earliest eligible site leaves more options for future sensors than skipping to a later site.",
  debug: "If the search stalls with low and high one apart, check that the midpoint rounds up.",
  fill: "Why is it enough to check gaps between adjacent selected sites?",
  edgeCases: ["For k = 2, choose both endpoints.", "For k = n, the answer is the smallest adjacent gap.", "Separate sites can have identical coordinates. The best distance can be zero."],
  revision: "Explain the exchange argument for the leftmost placement before describing the binary search.",
  further: "Now suppose some sites are forbidden. Can the same feasibility test skip them?",
  quiz: {
    question: "If a gap of 8 fails, what do you know about a gap of 9?",
    answers: ["It also fails", "It must work", "We must try 9 independently"],
    correct: 0,
    feedback: "A placement satisfying nine would also satisfy eight, so the failure at eight rules nine out.",
  },
  practice: {
    title: "Space trail sensors as far apart as possible",
    description: "Place exactly k sensors at different listed sites and maximize the minimum distance between adjacent chosen sites. Each entry is a site, even when coordinates repeat.",
    format: "Read n and k, then n nondecreasing integer coordinates. Print the maximum minimum distance.",
    constraints: "2 ≤ k ≤ n ≤ 5000. Coordinates are between 0 and 10⁹, inclusive.",
    input: "5 3\n0 2 5 9 10\n",
    output: "5\n",
    hints: ["Check one proposed distance by always choosing the earliest eligible site.", "If a gap fails, discard it and all greater gaps. Round the midpoint upward."],
  },
  code: {
    c: String.raw`#include <stdio.h>

int main(void) {
    int n, k, sites[5000];
    if (scanf("%d%d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &sites[i]);
    int low = 0, high = sites[n - 1] - sites[0];
    while (low < high) {
        int gap = low + (high - low + 1) / 2;
        int last = sites[0], count = 1;
        for (int i = 1; i < n && count < k; i++) {
            if (sites[i] - last >= gap) {
                last = sites[i];
                count++;
            }
        }
        if (count >= k) low = gap;
        else high = gap - 1;
    }
    printf("%d\n", low);
    return 0;
}`,
    python: `import sys

n, k, *sites = map(int, sys.stdin.buffer.read().split())
low, high = 0, sites[-1] - sites[0]
while low < high:
    gap = low + (high - low + 1) // 2
    last, count = sites[0], 1
    for i in range(1, n):
        if sites[i] - last >= gap:
            last = sites[i]
            count += 1
            if count == k:
                break
    if count >= k:
        low = gap
    else:
        high = gap - 1
print(low)`,
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), k = in.nextInt();
        int[] sites = new int[n];
        for (int i = 0; i < n; i++) sites[i] = in.nextInt();
        int low = 0, high = sites[n - 1] - sites[0];
        while (low < high) {
            int gap = low + (high - low + 1) / 2;
            int last = sites[0], count = 1;
            for (int i = 1; i < n && count < k; i++) {
                if (sites[i] - last >= gap) {
                    last = sites[i];
                    count++;
                }
            }
            if (count >= k) low = gap;
            else high = gap - 1;
        }
        System.out.println(low);
    }
}`,
  },
}]);
