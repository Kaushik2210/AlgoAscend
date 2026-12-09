import { defineTopics } from "./define.ts";

export const interviewJumpLayers = defineTopics([{
  id: "minimum-jumps-by-bfs-layers",
  stage: 14,
  minutes: 30,
  title: "Coding mock: minimum forward jumps with BFS layers",
  objective: "Compress BFS into a linear scan by representing reachable prefixes with endpoints.",
  prerequisites: "Breadth-first search, greedy invariants, and array indexing.",
  analogy: "From a marked tile you can jump to any tile up to its printed range. Survey all tiles reachable in the same number of jumps before committing to another jump.",
  explanation: "Treat each index as a vertex with edges to every later position within its jump range. The positions reachable in at most t jumps are a prefix because each jump can stop anywhere within range. Scan through that prefix while computing the furthest index reachable with one more jump. On reaching the current boundary, advance to the next layer or report failure if the boundary cannot extend.",
  invariant: "When a layer closes, its boundary is the last index reachable with at most the current jump count, and farthest covers every outgoing range from that prefix. Ranges start immediately after reachable positions, so any extension fills every index up to farthest. Each boundary expansion adds exactly one BFS step.",
  pseudocode: "steps = boundary = farthest = 0\nfor i from 0 to n−2:\n  farthest = max(farthest, i + a[i])\n  if i == boundary:\n    if farthest == boundary: return −1\n    steps += 1\n    boundary = farthest\n    if boundary >= n−1: return steps\nreturn steps",
  time: "O(n) to read and scan the array",
  space: "O(1) extra state beyond the input",
  trace: [
    ["Ranges [2, 3, 1, 1, 4], zero jumps", "Only index 0 is reachable."],
    ["After one jump, reach through index 2", "Index 0 can reach either 1 or 2."],
    ["Scan indices 1 and 2", "Index 1 can reach index 4, while index 2 can reach only index 3."],
    ["After two jumps, reach index 4", "One optimal route is 0 → 1 → 4."],
  ],
  misconception: "Jumping to the furthest immediate index can leave you with a smaller range on the next move.",
  debug: "On [1, 0, 2], the scan must reject at index 1 before the range on the unreachable final tile can affect the answer.",
  fill: "Why does the scan stop before the final index rather than count a jump from it?",
  edgeCases: ["A one-tile array needs zero jumps.", "A zero at a layer boundary can leave the destination unreachable.", "An overshooting range still permits landing exactly on the last tile."],
  revision: "Explain the quadratic explicit graph first, then justify why each BFS layer needs only a boundary.",
  further: "If each tile has an exact jump length, recheck the reachable-prefix assumption.",
  quiz: {
    question: "On the trace, how many jumps are needed to reach the last tile?",
    answers: ["1", "2", "3"],
    correct: 1,
    feedback: "Land at index 1 first. Its range reaches the final tile on the second jump.",
  },
  practice: {
    title: "Reach the last tile in the fewest hops",
    description: "Starting at index zero, each jump from index i may advance by any positive distance up to the range listed at i. Find the minimum jumps to land on the last index, or −1 if it is unreachable.",
    format: "Read n and then n nonnegative jump ranges. Print the minimum number of jumps or −1.",
    constraints: "1 ≤ n ≤ 50,000 and 0 ≤ range ≤ 50,000.",
    input: "5\n2 3 1 1 4\n",
    output: "2\n",
    hints: ["Each jump is one edge in an unweighted graph.", "All indices reachable in at most a given number of jumps form a prefix.", "Compute the next prefix boundary while scanning the current one."],
  },
  code: {
    c: `#include <stdio.h>

static int range[50000];

static int minimum_jumps(int n) {
    int jumps = 0, boundary = 0, farthest = 0;
    for (int i = 0; i < n - 1; i++) {
        int reach = i + range[i];
        if (reach > farthest) farthest = reach;
        if (i == boundary) {
            if (farthest == boundary) return -1;
            jumps++;
            boundary = farthest;
            if (boundary >= n - 1) return jumps;
        }
    }
    return jumps;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &range[i]);
    printf("%d\\n", minimum_jumps(n));
    return 0;
}`,
    python: `import sys

def minimum_jumps(ranges):
    last = len(ranges) - 1
    jumps = boundary = farthest = 0
    for i in range(last):
        farthest = max(farthest, i + ranges[i])
        if i == boundary:
            if farthest == boundary:
                return -1
            jumps += 1
            boundary = farthest
            if boundary >= last:
                return jumps
    return jumps

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n = next(tokens)
print(minimum_jumps([next(tokens) for _ in range(n)]))`,
    java: `import java.io.BufferedInputStream;
import java.util.Scanner;

public class Main {
    static int minimumJumps(int[] range) {
        int last = range.length - 1, jumps = 0, boundary = 0, farthest = 0;
        for (int i = 0; i < last; i++) {
            farthest = Math.max(farthest, i + range[i]);
            if (i == boundary) {
                if (farthest == boundary) return -1;
                jumps++;
                boundary = farthest;
                if (boundary >= last) return jumps;
            }
        }
        return jumps;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        int[] range = new int[in.nextInt()];
        for (int i = 0; i < range.length; i++) range[i] = in.nextInt();
        System.out.println(minimumJumps(range));
    }
}`,
  },
}]);
