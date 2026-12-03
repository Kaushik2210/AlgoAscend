import { defineTopics } from "./define.ts";

export const functionalGraphs = defineTopics([
  {
    "id": "functional-graphs-tails-and-cycles",
    "stage": 6,
    "title": "Tails and cycles in functional graphs",
    "objective": "Count the distinct states visited from every start when every state has exactly one successor.",
    "prerequisites": "Directed graphs, indegrees, and FIFO queues.",
    "analogy": "Each hallway points to exactly one next hallway. Every walk eventually repeats a loop, with an optional approach before it.",
    "explanation": "First queue the vertices of indegree zero. Remove each and decrement its successor's indegree, saving the removal order. A cycle vertex always has a remaining predecessor on its cycle. Any vertices that survive the peeling must belong to cycles, because every survivor has a successor and an incoming edge within the remaining graph. Walk each remaining cycle once to measure its length and once to label its members. Restore the removed vertices backward so each tail vertex can add one to its successor's answer.",
    "invariant": "When a removed vertex is restored, its successor was removed later or lies on a cycle. Its successor's distinct-state count is already known.",
    "pseudocode": "peel indegree-zero vertices into an order list\nfor each unlabeled surviving vertex:\n  walk its cycle to measure the length\n  label every member with that length\nrestore vertices in reverse removal order using steps[u] = 1 + steps[next[u]]",
    "time": "O(n) because the graph has exactly n directed edges",
    "space": "O(n) for successors, indegrees, removal order, and answers",
    "trace": [
      [
        "Successors [1,2,3,2,1]",
        "Vertices 0 and 4 have no incoming edges. Vertices 2 and 3 form a cycle."
      ],
      [
        "Peel 0 and 4, then 1",
        "Removing both predecessors of 1 makes its indegree zero."
      ],
      [
        "Label cycle vertices 2 and 3 with 2",
        "Either start visits both cycle vertices before repeating."
      ],
      [
        "Restore 1, 4, 0",
        "Vertex 1 has answer 3. The restored predecessors both have answer 4."
      ]
    ],
    "misconception": "Assigning a cycle's length to its entire component misses any tail before the cycle.",
    "debug": "Make a chain that reaches a self-loop. Each additional tail edge adds one new state.",
    "fill": "In what order must removed vertices be restored?",
    "edgeCases": [
      "A self-loop is a cycle of length one.",
      "Separate components can have different cycle lengths.",
      "Several tail vertices can share the same successor."
    ],
    "revision": "Why can no cycle vertex enter the peeling queue?",
    "further": "Add binary lifting to answer which state is visited after a specified number of steps.",
    "quiz": {
      "question": "After peeling, vertices 2 and 3 form a cycle. Vertex 1 points to 2. What is the count from 1?",
      "answers": [
        "2",
        "3",
        "4"
      ],
      "correct": 1,
      "feedback": "Starting from 1 visits 1, 2, and 3 before returning to 2."
    },
    "practice": {
      "title": "Count unique states before a workflow repeats",
      "description": "A workflow follows its configured transition forever. Count how many distinct states each start visits.",
      "format": "Read n, then n zero-based successors. Print n counts in vertex order.",
      "constraints": "1 ≤ n ≤ 5000. Every successor is between 0 and n − 1.",
      "input": "5\n1 2 3 2 1\n",
      "output": "4 3 2 2 4\n",
      "hints": [
        "Remove states that cannot lie on a cycle by tracking indegrees.",
        "After labeling the cycles, restore each tail in reverse order."
      ]
    },
    code: {
      c: `#include <stdio.h>

int main(void) {
    int n, next[5000], degree[5000] = {0}, answer[5000] = {0}, order[5000];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &next[i]);
        degree[next[i]]++;
    }
    int removed = 0;
    for (int i = 0; i < n; i++) if (degree[i] == 0) order[removed++] = i;
    for (int i = 0; i < removed; i++) {
        int v = next[order[i]];
        if (--degree[v] == 0) order[removed++] = v;
    }
    for (int i = 0; i < n; i++) {
        if (degree[i] == 0 || answer[i] != 0) continue;
        int length = 1;
        for (int v = next[i]; v != i; v = next[v]) length++;
        int v = i;
        do {
            answer[v] = length;
            v = next[v];
        } while (v != i);
    }
    while (removed > 0) {
        int u = order[--removed];
        answer[u] = 1 + answer[next[u]];
    }
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", answer[i]);
    puts("");
    return 0;
}
`,
      python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n = next(tokens)
successor = [next(tokens) for _ in range(n)]
degree = [0] * n
answer = [0] * n
for v in successor:
    degree[v] += 1
order = [u for u in range(n) if degree[u] == 0]
for u in order:
    v = successor[u]
    degree[v] -= 1
    if degree[v] == 0:
        order.append(v)
for u in range(n):
    if degree[u] == 0 or answer[u]:
        continue
    cycle = [u]
    v = successor[u]
    while v != u:
        cycle.append(v)
        v = successor[v]
    for v in cycle:
        answer[v] = len(cycle)
for u in reversed(order):
    answer[u] = 1 + answer[successor[u]]
print(*answer)
`,
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] next = new int[n], degree = new int[n], answer = new int[n], order = new int[n];
        for (int i = 0; i < n; i++) {
            next[i] = in.nextInt();
            degree[next[i]]++;
        }
        int removed = 0;
        for (int i = 0; i < n; i++) if (degree[i] == 0) order[removed++] = i;
        for (int i = 0; i < removed; i++) {
            int v = next[order[i]];
            if (--degree[v] == 0) order[removed++] = v;
        }
        for (int i = 0; i < n; i++) {
            if (degree[i] == 0 || answer[i] != 0) continue;
            int length = 1;
            for (int v = next[i]; v != i; v = next[v]) length++;
            int v = i;
            do {
                answer[v] = length;
                v = next[v];
            } while (v != i);
        }
        while (removed > 0) {
            int u = order[--removed];
            answer[u] = 1 + answer[next[u]];
        }
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) line.append(' ');
            line.append(answer[i]);
        }
        System.out.println(line);
    }
}
`,
    },
  },
]);
