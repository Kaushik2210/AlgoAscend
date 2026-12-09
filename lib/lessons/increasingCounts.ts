import { defineTopics } from "./define.ts";

export const increasingCounts = defineTopics([{
  id: "count-longest-increasing-subsequences",
  stage: 9,
  title: "Count longest increasing subsequences with a Fenwick tree",
  objective: "Aggregate both the best length and its number of realizations over smaller ending values.",
  prerequisites: "Longest increasing subsequence DP, prefix queries, and Fenwick trees.",
  analogy: "Keep a record of the longest relay teams that finish at each checkpoint, including how many tied for the record.",
  explanation: "Process array positions left to right. Map each value to its one-based rank in the fixed value range. Query ranks strictly below the current rank for the longest subsequences that can be extended. Each Fenwick entry stores a pair. A merge keeps the longer pair or sums the counts when the lengths tie. Extend the result by one, or start a single-element subsequence if the prefix has length zero. Insert the new pair into the tree.",
  invariant: "Each pair summarizes the maximum length and the number of index sequences attaining it in its covered range. A Fenwick prefix query combines disjoint ranges, so each predecessor index contributes at most once. Extending predecessors with the current index gives distinct sequences, including when two predecessor positions carry the same value.",
  pseudocode: "tree = neutral pairs (0, 0)\nfor value in array order:\n  rank = value + 10001\n  length, count = tree.query(rank - 1)\n  if length == 0: count = 1\n  tree.merge_at(rank, (length + 1, count))\nprint tree.query(20001)",
  time: "O(U + n log U) for U possible values",
  space: "O(U) auxiliary space for U possible values, excluding input buffering",
  trace: [
    ["First 1: length 1, count 1", "The prefix below 1 is empty, so this position starts a sequence."],
    ["Second 1: length 1, count 2 at value 1", "An equal value cannot extend the first 1. Both positions contribute a singleton."],
    ["3: length 2, count 2", "Either singleton can precede the 3."],
    ["2: length 2, count 2 at value 2", "The prefix below 2 excludes 3. The full query now combines two length-2 endings for a total of four."],
  ],
  misconception: "Including the current value in the prefix lets equal values extend one another.",
  debug: "On [4, 4, 4], expect length 1 and count 3. An answer of length 3 indicates a prefix boundary error.",
  fill: "Why do we sum counts only when the two lengths are equal?",
  edgeCases: ["All equal positions contribute separate length-1 sequences.", "A strictly decreasing array also has only singleton optima.", "A count can be zero modulo the modulus even when its length is positive."],
  revision: "Use the length to detect an empty prefix. Read counts modulo 1,000,000,007.",
  further: "Use coordinate compression when the value range is much larger than the array.",
  quiz: {
    question: "How many longest strictly increasing index subsequences are in [1, 1, 3, 2]?",
    answers: ["2", "4", "6"],
    correct: 1,
    feedback: "Either of the two positions holding 1 can precede either the 3 or the 2.",
  },
  practice: {
    title: "Count record runs",
    description: "Print the length of a longest strictly increasing subsequence and the number of subsequences of that length modulo 1,000,000,007. Subsequences are distinct when they use different indices.",
    format: "Read n, then n integers in array order. Print length and count separated by a space.",
    constraints: "1 ≤ n ≤ 50,000. Each value is in [−10,000, 10,000].",
    input: "4\n1 1 3 2\n",
    output: "2 4\n",
    hints: ["Aggregate states by ending value while processing the input in index order.", "Query ranks below the current value to enforce strict increase.", "The identity is (0, 0). An empty predecessor prefix creates one new singleton."],
  },
  code: {
    c: `#include <stdio.h>

enum { LIMIT = 20001, MOD = 1000000007 };
typedef struct { int length, count; } Pair;
static Pair tree[LIMIT + 1];

static Pair merge(Pair a, Pair b) {
    if (a.length != b.length) return a.length > b.length ? a : b;
    return (Pair){a.length, (a.count + b.count) % MOD};
}

static Pair query(int rank) {
    Pair best = {0, 0};
    for (; rank > 0; rank -= rank & -rank)
        best = merge(best, tree[rank]);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        int value;
        scanf("%d", &value);
        int rank = value + 10001;
        Pair best = query(rank - 1);
        if (best.length == 0) best.count = 1;
        best.length++;
        for (; rank <= LIMIT; rank += rank & -rank)
            tree[rank] = merge(tree[rank], best);
    }
    Pair result = query(LIMIT);
    printf("%d %d\\n", result.length, result.count);
    return 0;
}`,
    python: `import sys

LIMIT, MOD = 20001, 1000000007
tree = [(0, 0)] * (LIMIT + 1)

def merge(a, b):
    if a[0] != b[0]:
        return a if a[0] > b[0] else b
    return a[0], (a[1] + b[1]) % MOD

def query(rank):
    best = (0, 0)
    while rank:
        best = merge(best, tree[rank])
        rank -= rank & -rank
    return best

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n = next(tokens)
for _ in range(n):
    rank = next(tokens) + 10001
    length, count = query(rank - 1)
    current = (length + 1, count if length else 1)
    while rank <= LIMIT:
        tree[rank] = merge(tree[rank], current)
        rank += rank & -rank
print(*query(LIMIT))`,
    java: `import java.io.BufferedInputStream;
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    static final int LIMIT = 20001, MOD = 1000000007;
    record Pair(int length, int count) {}
    static final Pair EMPTY = new Pair(0, 0);
    static final Pair[] tree = new Pair[LIMIT + 1];

    static Pair merge(Pair a, Pair b) {
        if (a.length() != b.length()) return a.length() > b.length() ? a : b;
        return new Pair(a.length(), (a.count() + b.count()) % MOD);
    }

    static Pair query(int rank) {
        Pair best = EMPTY;
        for (; rank > 0; rank -= rank & -rank)
            best = merge(best, tree[rank]);
        return best;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        Arrays.fill(tree, EMPTY);
        int n = in.nextInt();
        for (int i = 0; i < n; i++) {
            int rank = in.nextInt() + 10001;
            Pair best = query(rank - 1);
            Pair current = new Pair(best.length() + 1, best.length() == 0 ? 1 : best.count());
            for (; rank <= LIMIT; rank += rank & -rank)
                tree[rank] = merge(tree[rank], current);
        }
        Pair best = query(LIMIT);
        System.out.println(best.length() + " " + best.count());
    }
}`,
  },
}]);
