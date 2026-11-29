import { defineTopics } from "./define.ts";

export const grundyGames = defineTopics([
  {
    "id": "sprague-grundy",
    "stage": 10,
    "title": "Sprague–Grundy values and impartial games",
    "objective": "Use mex and XOR to solve a sum of finite impartial games.",
    "prerequisites": "Nim, dynamic programming, and normal-play rules.",
    "analogy": "Replace every pile’s local move options with an equivalent Nim number, then combine the numbers.",
    "explanation": "An impartial game offers the same moves to either player from a given position. The Grundy value of a position is the mex, or smallest missing nonnegative number, of the values of its legal successors. Terminal states have value zero. In a sum of independent games where a move changes one component, XOR their Grundy values. Zero is losing under normal play.",
    "invariant": "When computing the value of pile size v, all smaller successor positions already have their exact values. The game’s allowed removals are positive, so this dependency order is acyclic.",
    "pseudocode": "for size from 0 through largest pile:\n  mark grundy[size−move] for all legal moves\n  grundy[size] = smallest unmarked nonnegative value\nxor the values of the supplied piles\nprint FIRST if xor is nonzero, otherwise SECOND",
    "time": "O(Hm + n) for m moves, n piles, and the largest precomputed size H",
    "space": "O(H+m) for a Grundy table and the current mex marks",
    "trace": [
      [
        "Allowed removals 1 and 2",
        "Pile zero is terminal, with value zero."
      ],
      [
        "g(1)=mex{0}=1 and g(2)=mex{1,0}=2",
        "The options for each pile point to states already evaluated."
      ],
      [
        "g(3)=mex{2,1}=0 and g(4)=mex{0,2}=1",
        "A nonempty pile can have Grundy value zero."
      ],
      [
        "Piles of size 4 and 2 give 1 xor 2 = 3",
        "The first player has a winning move."
      ]
    ],
    "misconception": "The number of legal moves alone does not determine a Grundy value. The values of the reachable positions matter.",
    "debug": "Use the single move k=2 and piles of sizes one and two. Size one is terminal even though it contains a token.",
    "fill": "What is mex of the set {0,2,4}?",
    "edgeCases": [
      "Duplicate allowed removals do not change mex.",
      "A pile with no legal move has value zero.",
      "Mex is at most the number of distinct legal moves."
    ],
    "revision": "When is it valid to xor values across different game components?",
    "further": "Find a winning move by trying decreases in a component’s Grundy value.",
    "quiz": {
      "question": "What is the Grundy value when the legal successor values are {0,2,4}?",
      "answers": [
        "0",
        "1",
        "3"
      ],
      "correct": 1,
      "feedback": "Zero is present and one is the smallest absent nonnegative value."
    },
    "practice": {
      "title": "Solve the combined subtraction game",
      "description": "Each move removes an allowed positive number from one pile. Decide the winner under optimal normal play.",
      "format": "Read n m, then m allowed removals, then n pile sizes. Print FIRST or SECOND.",
      "constraints": "1 ≤ n ≤ 300, 1 ≤ m ≤ 15, 1 ≤ removal ≤ 400, and 0 ≤ pile size ≤ 400.",
      "input": "2 2\n1 2\n4 2\n",
      "output": "FIRST\n",
      "hints": [
        "Process pile sizes in increasing order.",
        "Mex never exceeds the number of allowed moves."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void) {
    int n, m, moves[15], grundy[401], total = 0;
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &moves[i]);
    for (int size = 0; size <= 400; size++) {
        int seen[16] = {0}, value = 0;
        for (int i = 0; i < m; i++) if (moves[i] <= size) seen[grundy[size - moves[i]]] = 1;
        while (seen[value]) value++;
        grundy[size] = value;
    }
    for (int i = 0; i < n; i++) {
        int size; scanf("%d", &size); total ^= grundy[size];
    }
    puts(total ? "FIRST" : "SECOND");
    return 0;
}`,
      python: `n, m = map(int, input().split())
moves = list(map(int, input().split()))
piles = list(map(int, input().split()))
grundy = []
for size in range(max(piles) + 1):
    seen = {grundy[size - move] for move in moves if move <= size}
    mex = 0
    while mex in seen:
        mex += 1
    grundy.append(mex)
total = 0
for size in piles:
    total ^= grundy[size]
print("FIRST" if total else "SECOND")`,
      java: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), total = 0;
        int[] moves = new int[m], grundy = new int[401];
        for (int i = 0; i < m; i++) moves[i] = in.nextInt();
        for (int size = 0; size < grundy.length; size++) {
            boolean[] seen = new boolean[m + 1];
            for (int move : moves) if (move <= size) seen[grundy[size - move]] = true;
            int value = 0;
            while (seen[value]) value++;
            grundy[size] = value;
        }
        for (int i = 0; i < n; i++) total ^= grundy[in.nextInt()];
        System.out.println(total == 0 ? "SECOND" : "FIRST");
    }
}`,
    },
  }
]);
