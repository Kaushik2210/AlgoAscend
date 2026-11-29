import { defineTopics } from "./define.ts";

export const nimGames = defineTopics([
  {
    "id": "nim-game",
    "stage": 10,
    "title": "Nim and XOR strategy",
    "objective": "Classify a normal-play Nim position and construct a winning first move.",
    "prerequisites": "Bitwise XOR and binary representation.",
    "analogy": "Combine pile sizes column by column without carrying. The result tells you whether there is a move that balances every bit.",
    "explanation": "A Nim move reduces one pile to a smaller nonnegative size. The xor of pile sizes is zero in losing positions. If xor is zero, changing one pile gives a nonzero xor. If xor is S≠0, choose a pile x with the highest bit of S set. Replacing x by x xor S clears its highest changed bit, so the new size is smaller and the position xor becomes zero.",
    "invariant": "The xor-zero and nonzero classes alternate in the required sense: every move from zero leaves it, and at least one move from nonzero reaches it. The all-empty terminal state has xor zero.",
    "pseudocode": "S = xor of all piles\nif S=0 return SECOND\nscan x in input order and choose the first x with (x xor S)<x\nreturn that pile index and new size",
    "time": "O(n) for n piles",
    "space": "O(n) for the pile list",
    "trace": [
      [
        "Piles [3,4,5]",
        "Their xor is 2."
      ],
      [
        "Check pile 0: 3 xor 2 = 1",
        "Reducing 3 to 1 is legal."
      ],
      [
        "New xor: 1 xor 4 xor 5 = 0",
        "The opponent now has a losing position under optimal play."
      ],
      [
        "Report FIRST 0 1",
        "Choose the first legal xor-zero move to make output deterministic."
      ]
    ],
    "misconception": "The arithmetic sum of piles does not characterize Nim. The winning move depends on XOR.",
    "debug": "Test two equal piles, all-empty piles, and a position with several valid winning moves.",
    "fill": "What xor value should the replacement move produce for the whole position?",
    "edgeCases": [
      "Zero-size piles can be present.",
      "The last mover wins under normal play.",
      "A nonzero xor always has at least one valid reducing move."
    ],
    "revision": "Why is x xor S smaller when x has S’s highest set bit?",
    "further": "Compare with misère Nim, where taking the last token loses.",
    "quiz": {
      "question": "Who wins under optimal play from piles [7,7]?",
      "answers": [
        "First player",
        "Second player",
        "It depends which pile is chosen"
      ],
      "correct": 1,
      "feedback": "Equal piles cancel under XOR, so the starting position is losing for the first player."
    },
    "practice": {
      "title": "Choose a winning Nim move",
      "description": "Decide who wins under optimal play and construct the first indexed winning move.",
      "format": "Read n, then n pile sizes. Print SECOND if losing. Otherwise print FIRST index newSize, choosing the lowest index whose reduction leaves zero XOR.",
      "constraints": "1 ≤ n ≤ 500 and 0 ≤ pile size ≤ 10⁹. Indices are zero-based.",
      "input": "3\n3 4 5\n",
      "output": "FIRST 0 1\n",
      "hints": [
        "Compute the whole xor before scanning for a move.",
        "A candidate is legal only if the modified pile is smaller."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void) {
    int n, sizes[500], total = 0;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) { scanf("%d", &sizes[i]); total ^= sizes[i]; }
    if (!total) { puts("SECOND"); return 0; }
    for (int i = 0; i < n; i++) {
        int next = sizes[i] ^ total;
        if (next < sizes[i]) { printf("FIRST %d %d\\n", i, next); break; }
    }
    return 0;
}`,
      python: `from functools import reduce
from operator import xor
n = int(input())
sizes = list(map(int, input().split()))
total = reduce(xor, sizes, 0)
if total == 0:
    print("SECOND")
else:
    for i, size in enumerate(sizes):
        nxt = size ^ total
        if nxt < size:
            print("FIRST", i, nxt)
            break`,
      java: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt(), total = 0;
        int[] sizes = new int[n];
        for (int i = 0; i < n; i++) { sizes[i] = in.nextInt(); total ^= sizes[i]; }
        if (total == 0) { System.out.println("SECOND"); return; }
        for (int i = 0; i < n; i++) {
            int next = sizes[i] ^ total;
            if (next < sizes[i]) { System.out.println("FIRST " + i + " " + next); return; }
        }
    }
}`,
    },
  }
]);
