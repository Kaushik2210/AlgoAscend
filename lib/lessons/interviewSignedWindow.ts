import { defineTopics } from "./define.ts";

export const interviewSignedWindow = defineTopics([{
  id: "shortest-signed-subarray-threshold",
  stage: 14,
  minutes: 30,
  title: "Coding mock: shortest signed subarray reaching a threshold",
  objective: "Explain both deque removal rules and use them to find the shortest qualifying subarray in linear time.",
  prerequisites: "Prefix sums, monotonic deques, and amortized analysis.",
  analogy: "A delivery run records gains and losses. Find the shortest consecutive run that earns enough to cover a fixed fee.",
  explanation: "Write the sum of a candidate interval as P[end] − P[start]. Keep candidate starts in a deque ordered by increasing prefix sum. At each end, pop qualifying starts from the front and record each length. From the back, discard earlier starts whose prefix is at least the current prefix. Push the current position only after both checks.",
  invariant: "A qualifying start has already reached its shortest remaining end, so later ends cannot improve its length. A later start with a smaller or equal prefix is at least as easy to satisfy and makes every future interval shorter, so it dominates the earlier start. The deque keeps increasing sums, so after the first nonqualifying start, no later entry qualifies at that end.",
  pseudocode: "for end from 0 to n:\n  while deque is nonempty and P[end] − P[front] >= target:\n    best = min(best, end − pop_front())\n  while deque is nonempty and P[back] >= P[end]:\n    pop_back()\n  push_back(end)\nreturn best, or −1 if unchanged",
  time: "O(n) because each position is pushed and popped at most once",
  space: "O(n) for the prefixes and deque",
  trace: [
    ["Values [3, −4, 2, 2, 1], target 5", "The prefix totals are [0, 3, −1, 1, 3, 4]."],
    ["At prefix index 2, total −1", "Discard both earlier candidates. This later start has a smaller prefix and therefore gives a larger future sum."],
    ["At prefix index 4, total 3", "The best available start has prefix −1. The difference is 4, so no interval ending here qualifies."],
    ["At prefix index 5, total 4", "Start at prefix index 2 for a sum of 5 and length 3. No earlier end yielded a qualifying interval."],
  ],
  misconception: "With negative values, expanding the window can decrease its sum and shrinking can increase it.",
  debug: "On [1, −1, 2, 2] with target 4, two prefixes tie at zero. Retain the later one to find length 2.",
  fill: "Why must the first loop keep removing fronts after it finds one qualifying interval?",
  edgeCases: ["Return 1 when a single reading meets the target.", "Return −1 when every subarray falls short.", "Use 64-bit prefix sums in C and Java."],
  revision: "During the mock, give a counterexample to a positive-only sliding window, then explain why each deque removal is safe.",
  further: "Compare against a quadratic scan on short random arrays containing both positive and negative terms.",
  quiz: {
    question: "Two candidate starts have equal prefix sums. Which one is better for a future end?",
    answers: ["The later start", "The earlier start", "Both always give equal lengths"],
    correct: 0,
    feedback: "They yield the same sum, and the later index gives a shorter interval.",
  },
  practice: {
    title: "Reach the target in the fewest readings",
    description: "Find the length of the shortest nonempty contiguous subarray with sum at least the target. The input may include positive values, negatives, and zeros.",
    format: "Read n and the target, then n integers. Print the shortest length or −1 if no interval qualifies.",
    constraints: "1 ≤ n ≤ 50,000. Absolute values are at most 1,000,000,000. The target is between 1 and 10¹⁴.",
    input: "5 5\n3 -4 2 2 1\n",
    output: "3\n",
    hints: ["Express the sum as a difference of prefix totals.", "A candidate with a smaller prefix and a later position dominates one with a larger prefix and an earlier position.", "Record and remove each qualifying front before inserting the current position."],
  },
  code: {
    c: `#include <stdio.h>

enum { LIMIT = 50000 };
static long long prefix[LIMIT + 1];
static int queue[LIMIT + 1];

int main(void) {
    int n;
    long long target;
    if (scanf("%d%lld", &n, &target) != 2) return 0;
    for (int i = 1; i <= n; i++) {
        int value;
        scanf("%d", &value);
        prefix[i] = prefix[i - 1] + value;
    }
    int head = 0, tail = 0, best = n + 1;
    for (int end = 0; end <= n; end++) {
        while (head < tail && prefix[end] - prefix[queue[head]] >= target) {
            int length = end - queue[head++];
            if (length < best) best = length;
        }
        while (head < tail && prefix[queue[tail - 1]] >= prefix[end]) tail--;
        queue[tail++] = end;
    }
    printf("%d\\n", best <= n ? best : -1);
    return 0;
}`,
    python: `import sys
from collections import deque

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, target = next(tokens), next(tokens)
candidates = deque([(0, 0)])
total, best = 0, n + 1
for end in range(1, n + 1):
    total += next(tokens)
    while candidates and total - candidates[0][1] >= target:
        start, _ = candidates.popleft()
        best = min(best, end - start)
    while candidates and candidates[-1][1] >= total:
        candidates.pop()
    candidates.append((end, total))
print(best if best <= n else -1)`,
    java: `import java.io.BufferedInputStream;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        int n = in.nextInt();
        long target = in.nextLong();
        long[] prefix = new long[n + 1];
        for (int i = 1; i <= n; i++) prefix[i] = prefix[i - 1] + in.nextInt();
        int[] queue = new int[n + 1];
        int head = 0, tail = 0, best = n + 1;
        for (int end = 0; end <= n; end++) {
            while (head < tail && prefix[end] - prefix[queue[head]] >= target)
                best = Math.min(best, end - queue[head++]);
            while (head < tail && prefix[queue[tail - 1]] >= prefix[end]) tail--;
            queue[tail++] = end;
        }
        System.out.println(best <= n ? best : -1);
    }
}`,
  },
}]);
