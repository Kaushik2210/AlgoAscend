import { defineTopics } from "./define.ts";

export const interviewGraphRounds = defineTopics([{
  id: "safe-workflow-states",
  stage: 14,
  minutes: 30,
  title: "Coding mock: safe workflow states",
  objective: "Count the starting states from which every possible run eventually stops.",
  prerequisites: "Directed graphs, outdegree and queues.",
  analogy: "A process may have a finish button and a retry loop. If it can keep choosing retry, finishing is possible but never guaranteed.",
  explanation: "Start at the states with no exits. For every edge u → v, put u on the predecessor list of v. Keep a count of exits from u that have yet to be certified safe. When v leaves the queue, reduce that count for every edge into v. Enqueue u exactly when its last pending exit disappears. Count the states that enter the queue.",
  invariant: "A queued state either stops immediately or has only previously certified successors. Every run from it must stop. At the end every remaining state has an exit to another remaining state. Following such exits in a finite graph must repeat a state, so a run can continue forever.",
  pseudocode: "build predecessors and count exits\nqueue all states with zero exits\nwhile queue is not empty:\n  pop v\n  for each predecessor u of v:\n    decrease pending[u]\n    if pending[u] is zero, enqueue u\nreturn total enqueued",
  time: "O(n + m) because each incoming edge is processed at most once",
  space: "O(n + m) for the queue, counts and predecessor lists",
  trace: [
    ["Pending [2, 1, 1, 1, 0] · queue [4]", "State 4 stops immediately. The pair 1 and 2 each have one exit, into each other."],
    ["Pop 4 · queue [3]", "State 3 had just one exit. It led to 4, so all runs from 3 stop."],
    ["Pop 3 · queue empty", "One exit from 0 leads to 3, but the other leads to 1. Its pending count drops from 2 to 1."],
    ["Safe states {3, 4} · answer 2", "A run from 0 can choose 1 and then repeat 1 → 2 → 1. The existence of the path through 3 does not guarantee termination."],
  ],
  misconception: "Marking a predecessor safe as soon as one safe successor is found changes the condition from every run to some run.",
  debug: "Draw a fork with a terminal on one side and a self-loop on the other. Trace the pending count at the fork.",
  fill: "Why does every vertex left outside the queue have a path to a cycle?",
  edgeCases: ["An isolated state is safe.", "A self-loop permits an infinite run.", "Count each parallel edge once in both the exit count and the predecessor list."],
  revision: "Explain why removing sinks works even in a graph with disconnected components.",
  further: "Store the longest possible run from each safe state as you process the queue.",
  quiz: {
    question: "State A has edges to a terminal B and to itself. Which states are safe?",
    answers: ["A and B", "Only B", "Neither"],
    correct: 1,
    feedback: "Remaining at A forever is allowed. Every run starting at B stops immediately.",
  },
  practice: {
    title: "Count the guaranteed stops",
    description: "A workflow has n states numbered 0 through n − 1. At each step it must follow one of the outgoing directed edges, stopping only if there are none. Count the starting states for which every possible run stops.",
    format: "Read n and m, then m pairs u v describing transitions from u to v. Print one integer, the number of safe starting states.",
    constraints: "1 ≤ n ≤ 200, 0 ≤ m ≤ 600 and 0 ≤ u, v < n. Repeated transitions and self-loops are allowed.",
    input: "5 5\n0 1\n1 2\n2 1\n0 3\n3 4\n",
    output: "2\n",
    hints: ["Which states stop without taking a single step?", "Work backwards. How many exits from a state still have an unknown outcome?"],
  },
  code: {
    c: String.raw`#include <stdio.h>

int main(void) {
    int n, m, head[200], next[600], from[600];
    int pending[200] = {0}, queue[200], front = 0, end = 0;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        pending[u]++;
        from[i] = u;
        next[i] = head[v];
        head[v] = i;
    }
    for (int i = 0; i < n; i++)
        if (pending[i] == 0) queue[end++] = i;
    while (front < end) {
        int v = queue[front++];
        for (int i = head[v]; i != -1; i = next[i]) {
            int u = from[i];
            if (--pending[u] == 0) queue[end++] = u;
        }
    }
    printf("%d\n", end);
    return 0;
}`,
    python: String.raw`import sys
from collections import deque

data = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(data), next(data)
parents = [[] for _ in range(n)]
pending = [0] * n
for _ in range(m):
    u, v = next(data), next(data)
    parents[v].append(u)
    pending[u] += 1

queue = deque(i for i in range(n) if pending[i] == 0)
safe = 0
while queue:
    v = queue.popleft()
    safe += 1
    for u in parents[v]:
        pending[u] -= 1
        if pending[u] == 0:
            queue.append(u)
print(safe)`,
    java: String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<Integer>> parents = new ArrayList<>();
        int[] pending = new int[n];
        for (int i = 0; i < n; i++) parents.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            parents.get(v).add(u);
            pending[u]++;
        }
        Queue<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < n; i++)
            if (pending[i] == 0) queue.add(i);
        int safe = 0;
        while (!queue.isEmpty()) {
            int v = queue.remove();
            safe++;
            for (int u : parents.get(v))
                if (--pending[u] == 0) queue.add(u);
        }
        System.out.println(safe);
    }
}`,
  },
}, {
  id: "alternating-color-route",
  stage: 14,
  minutes: 30,
  title: "Coding mock: alternating color route",
  objective: "Find the fewest edges in a walk whose consecutive edge colors differ.",
  prerequisites: "Breadth-first search and directed adjacency lists.",
  analogy: "A travel pass forces you to alternate bus and train rides. Two passengers can stand at the same station with different choices for their next ride.",
  explanation: "Treat a state as a vertex and the color of the last edge. From (u, last), follow only edges with the other color. Enqueue both states at vertex 0 with distance zero so either color can start the walk. Mark a state visited at enqueue time. The first target state removed from the queue gives the answer.",
  invariant: "Each legal walk corresponds to a path through these states and every state transition appends one legal edge. Both start states cost zero. BFS processes states in nondecreasing length, so no shorter legal walk exists when the target is removed.",
  pseudocode: "enqueue (0, 0) and (0, 1) at distance 0\nwhile queue is not empty:\n  pop (u, last)\n  if u is the target, return distance[u][last]\n  for each edge (u, v, color):\n    if color differs from last and (v, color) is unseen:\n      record one more edge and enqueue (v, color)\nreturn -1",
  time: "O(n + m) with at most two visits per vertex and two scans per edge",
  space: "O(n + m) for adjacency lists and two states per vertex",
  trace: [
    ["Queue [(0, 0), (0, 1)] · distance 0", "The initial colors are placeholders. Either color may be used first."],
    ["Distance 1 · (1, 0) and (2, 0)", "Reaching 1 directly leaves us unable to take its edge to 3. Both edges would have color 0."],
    ["Distance 2 · (1, 1)", "Going through 2 lets us reach 1 again. This time the arrival color is 1, so a departure on color 0 is allowed."],
    ["Distance 3 · (3, 0)", "Follow 0 → 2 → 1 → 3. Every shorter walk to 3 repeats a color."],
  ],
  misconception: "A single visited flag per vertex can discard the only arrival that permits the final edge.",
  debug: "Print each queued vertex together with its arrival color. Vertex 1 should appear twice in the example.",
  fill: "How many distinct states can enter the queue if every vertex is reachable on both colors?",
  edgeCases: ["If n is 1 the empty walk costs zero.", "Parallel edges may supply different arrival colors.", "A self-loop can change which color is permitted next."],
  revision: "Explain why visiting a vertex twice can be necessary, but a third visit cannot improve this BFS.",
  further: "Replace the colors with three modes and forbid only immediate repetitions. Derive the new state count.",
  quiz: {
    question: "You reach a station on color 0 in one step and on color 1 in two steps. Its only exit has color 0. Which arrival lets you leave?",
    answers: ["Both arrivals", "Only the first", "Only the second"],
    correct: 2,
    feedback: "The two-step arrival ends on color 1, making the next edge of color 0 legal.",
  },
  practice: {
    title: "Route with alternating colors",
    description: "In a directed graph with vertices 0 through n − 1, travel from 0 to n − 1. Either color may be used first, and consecutive edges must have different colors. Vertices may repeat. Minimize the number of edges.",
    format: "Read n and m, then m triples u v c for edges from u to v of color c. Print the minimum number of edges, or -1 if no such walk exists.",
    constraints: "1 ≤ n ≤ 200, 0 ≤ m ≤ 600, 0 ≤ u, v < n and c is 0 or 1. Parallel edges and self-loops are allowed.",
    input: "4 4\n0 1 0\n0 2 0\n2 1 1\n1 3 0\n",
    output: "3\n",
    hints: ["Which information about your last move changes your next choices?", "Use two distance entries per vertex and allow either initial color."],
  },
  code: {
    c: String.raw`#include <stdio.h>

int main(void) {
    int n, m, head[200], to[600], color[600], next[600];
    int dist[400], queue[400], front = 0, end = 0;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int u = 0; u < n; u++) head[u] = -1;
    for (int i = 0; i < m; i++) {
        int u;
        if (scanf("%d%d%d", &u, &to[i], &color[i]) != 3) return 1;
        next[i] = head[u];
        head[u] = i;
    }
    // Encode (vertex, last color) as 2 * vertex + last.
    for (int s = 0; s < 2*n; s++) dist[s] = -1;
    for (int s = 0; s < 2; s++) {
        dist[s] = 0;
        queue[end++] = s;
    }
    while (front < end) {
        int s = queue[front++], u = s / 2;
        if (u == n - 1) {
            printf("%d\n", dist[s]);
            return 0;
        }
        for (int i = head[u]; i != -1; i = next[i]) {
            int t = 2 * to[i] + color[i];
            if (color[i] == s % 2 || dist[t] >= 0) continue;
            dist[t] = dist[s] + 1;
            queue[end++] = t;
        }
    }
    puts("-1");
    return 0;
}`,
    python: String.raw`import sys
from collections import deque

data = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(data), next(data)
edges = [[] for _ in range(n)]
for _ in range(m):
    u, v, color = next(data), next(data), next(data)
    edges[u].append((v, color))

dist = [[-1, -1] for _ in range(n)]
dist[0] = [0, 0]
queue = deque([(0, 0), (0, 1)])
answer = -1
while queue:
    u, last = queue.popleft()
    if u == n - 1:
        answer = dist[u][last]
        break
    for v, color in edges[u]:
        if color != last and dist[v][color] == -1:
            dist[v][color] = dist[u][last] + 1
            queue.append((v, color))
print(answer)`,
    java: String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<int[]>> edges = new ArrayList<>();
        int[][] dist = new int[n][2];
        for (int i = 0; i < n; i++) {
            edges.add(new ArrayList<>());
            Arrays.fill(dist[i], -1);
        }
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt(), c = in.nextInt();
            edges.get(u).add(new int[]{v, c});
        }
        Queue<int[]> queue = new ArrayDeque<>();
        for (int c = 0; c < 2; c++) {
            dist[0][c] = 0;
            queue.add(new int[]{0, c});
        }
        while (!queue.isEmpty()) {
            int[] state = queue.remove();
            int u = state[0], last = state[1];
            if (u == n - 1) {
                System.out.println(dist[u][last]);
                return;
            }
            for (int[] edge : edges.get(u)) {
                int v = edge[0], c = edge[1];
                if (c == last || dist[v][c] >= 0) continue;
                dist[v][c] = dist[u][last] + 1;
                queue.add(new int[]{v, c});
            }
        }
        System.out.println(-1);
    }
}`,
  },
}]);
