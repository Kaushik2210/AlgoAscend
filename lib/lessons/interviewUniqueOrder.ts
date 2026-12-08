import { defineTopics } from "./define.ts";

export const interviewUniqueOrder = defineTopics([{
  id: "unique-dependency-order",
  stage: 14,
  title: "Interview drill: is the dependency order unique?",
  objective: "Distinguish a forced order, multiple valid orders, and a cycle using Kahn's algorithm.",
  prerequisites: "Directed graphs, indegrees, and topological sorting.",
  analogy: "A workshop can start any task whose prerequisites are complete. Two ready tasks give you a choice about what to do next.",
  explanation: "Queue every vertex with zero incoming edges. Choose one, remove its outgoing edges, and enqueue vertices whose incoming edge count drops to zero. Record whether two or more vertices were ever ready together. If the queue empties before processing all vertices, there is a cycle. Otherwise, two ready choices at any step imply multiple orders, while a single ready choice at every step forces a unique order.",
  invariant: "The queue holds exactly the vertices with no remaining prerequisites. If the graph is acyclic, choosing any queued vertex allows the order to be completed.",
  pseudocode: "queue = all zero-indegree vertices\nwhile queue nonempty:\n  if queue has more than one vertex: remember ambiguity\n  u = dequeue; increment processed\n  decrement indegrees on outgoing edges and enqueue new zeros\nif processed < n: print IMPOSSIBLE\nelse if ambiguous: print MULTIPLE\nelse: print UNIQUE",
  time: "O(n + m) for n vertices and m directed edges",
  space: "O(n + m) for adjacency lists, indegrees, and the queue",
  trace: [
    ["Tasks 1 → 3, 2 → 3, 3 → 4", "The initial queue contains one and two. Both possible first tasks can lead to a complete schedule."],
    ["Process 1 and 2", "Task three becomes ready only after both prerequisites are done."],
    ["Process 3, then 4", "All tasks were processed and there was an earlier choice. Report MULTIPLE."],
  ],
  misconception: "Seeing two choices does not prove multiple complete schedules until you also rule out a cycle elsewhere.",
  debug: "Combine two isolated tasks with a separate cycle. Even though the queue initially offers a choice, the correct answer is IMPOSSIBLE.",
  fill: "Why should you enqueue a dependent only when its indegree becomes exactly zero?",
  edgeCases: ["One isolated task has a unique order.", "A self-loop prevents a schedule.", "Repeated edges must each increment and later decrement the indegree, but they do not add extra choices."],
  revision: "Explain why a zero-indegree choice can always start a topological order in an acyclic graph.",
  further: "When multiple schedules exist, return the lexicographically smallest one using a min-heap.",
  quiz: {
    question: "Two tasks are initially ready, but a separate pair forms a directed cycle. What should the algorithm report?",
    answers: ["UNIQUE", "MULTIPLE", "IMPOSSIBLE"],
    correct: 2,
    feedback: "The queue eventually empties with both cycle vertices unprocessed, so no full schedule exists.",
  },
  practice: {
    title: "Classify the dependency order for a build pipeline",
    description: "Decide whether all build tasks can be ordered and, if so, whether the order is forced.",
    format: "Read n and m, then m ordered pairs u v meaning u must precede v. Print UNIQUE, MULTIPLE, or IMPOSSIBLE.",
    constraints: "1 ≤ n ≤ 1000, 0 ≤ m ≤ 5000, and 1 ≤ u,v ≤ n. Repeated edges and self-loops may appear.",
    input: "4 3\n1 3\n2 3\n3 4\n",
    output: "MULTIPLE\n",
    hints: ["Track how many tasks are currently eligible as you perform a topological sort.", "Process the entire queue even after seeing a choice, because a cycle takes precedence."],
  },
  code: {
    c: String.raw`#include <stdio.h>

int main(void) {
    int n, m, head[1001], indegree[1001] = {0};
    int destination[5000], next[5000], queue[1000];
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int u = 1; u <= n; u++) head[u] = -1;
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d%d", &u, &v);
        destination[i] = v;
        next[i] = head[u];
        head[u] = i;
        indegree[v]++;
    }
    int front = 0, back = 0, multiple = 0;
    for (int u = 1; u <= n; u++) {
        if (indegree[u] == 0) queue[back++] = u;
    }
    while (front < back) {
        if (back - front > 1) multiple = 1;
        int u = queue[front++];
        for (int i = head[u]; i != -1; i = next[i]) {
            int v = destination[i];
            if (--indegree[v] == 0) queue[back++] = v;
        }
    }
    if (front < n) puts("IMPOSSIBLE");
    else puts(multiple ? "MULTIPLE" : "UNIQUE");
    return 0;
}`,
    python: `import sys
from collections import deque

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(tokens), next(tokens)
neighbors = [[] for _ in range(n + 1)]
indegree = [0] * (n + 1)
for _ in range(m):
    u, v = next(tokens), next(tokens)
    neighbors[u].append(v)
    indegree[v] += 1
ready = deque(u for u in range(1, n + 1) if indegree[u] == 0)
processed = 0
multiple = False
while ready:
    if len(ready) > 1:
        multiple = True
    u = ready.popleft()
    processed += 1
    for v in neighbors[u]:
        indegree[v] -= 1
        if indegree[v] == 0:
            ready.append(v)
if processed < n:
    print("IMPOSSIBLE")
else:
    print("MULTIPLE" if multiple else "UNIQUE")`,
    java: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<Integer>> neighbors = new ArrayList<>();
        for (int u = 0; u <= n; u++) neighbors.add(new ArrayList<>());
        int[] indegree = new int[n + 1], queue = new int[n];
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            neighbors.get(u).add(v);
            indegree[v]++;
        }
        int front = 0, back = 0;
        boolean multiple = false;
        for (int u = 1; u <= n; u++) {
            if (indegree[u] == 0) queue[back++] = u;
        }
        while (front < back) {
            if (back - front > 1) multiple = true;
            int u = queue[front++];
            for (int v : neighbors.get(u)) {
                if (--indegree[v] == 0) queue[back++] = v;
            }
        }
        if (front < n) System.out.println("IMPOSSIBLE");
        else System.out.println(multiple ? "MULTIPLE" : "UNIQUE");
    }
}`,
  },
}]);
