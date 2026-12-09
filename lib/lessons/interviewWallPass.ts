import { defineTopics } from "./define.ts";

export const interviewWallPass = defineTopics([{
  id: "grid-route-with-one-wall-pass",
  stage: 14,
  title: "Interview drill: shortest grid route with one wall pass",
  objective: "Track a remaining resource in the BFS state so arrivals at the same cell can have different futures.",
  prerequisites: "Breadth-first search, queues, and grid coordinates.",
  analogy: "Two couriers at the same checkpoint have different options if one has already used their single access pass.",
  explanation: "Search a graph with two copies of each cell, one for an unused pass and one for a spent pass. A move into an open cell preserves the pass state. A move into a wall spends the pass and is legal only from the unused state. All moves cost one, so BFS can return when it first dequeues the goal in either state.",
  invariant: "A queued triple (row, column, spent) is reached using the fewest moves for that exact triple when first discovered. States with the pass unused can cross a later wall, so a route that reaches a cell earlier with the pass spent does not justify discarding every later arrival.",
  pseudocode: "enqueue (0, 0, unused) with distance 0\nwhile queue is nonempty:\n  pop (r, c, spent)\n  return its distance if at goal\n  for each neighbor inside the grid:\n    nextSpent = spent + isWall(neighbor)\n    if nextSpent <= 1 and state is unseen:\n      mark and enqueue it at distance + 1\nreturn -1",
  time: "O(rows × columns) for two states per cell",
  space: "O(rows × columns) for distances and the queue",
  trace: [
    ["Start at (0, 0) with the pass unused", "Each move into a neighboring cell costs one step."],
    ["(1, 1) is reachable with either pass state", "Down then right crosses the wall at (1, 0). Right then down reaches the same cell without spending the pass."],
    ["Cross the wall at (2, 1)", "Only the arrival with an unused pass can use this continuation from (1, 1)."],
    ["Reach (2, 3) in 5 moves", "Move right twice after crossing. Five moves also match the Manhattan distance, so the route is optimal."],
  ],
  misconception: "A visited flag indexed by cell alone can discard the arrival needed to cross a later wall.",
  debug: "Explore down before right on the sample. A cell-only BFS returns −1 because the spent state reaches the key cell first.",
  fill: "Why is it safe to stop at the first dequeued goal even if its pass is spent?",
  edgeCases: ["A one-cell grid takes zero moves.", "Some routes require no pass.", "A route that needs two walls is invalid."],
  revision: "In an interview, say what distinguishes two states before describing the queue.",
  further: "If moves have unequal nonnegative costs, run Dijkstra over the same expanded states.",
  quiz: {
    question: "What distinguishes the two BFS states at a given cell?",
    answers: ["Whether the wall pass has been spent", "Which neighbor was visited first", "Whether the row is even"],
    correct: 0,
    feedback: "The spent flag changes the legal moves from that cell.",
  },
  practice: {
    title: "One pass through the archive",
    description: "Find the fewest moves from the top-left cell to the bottom-right cell. In each move, enter an orthogonal neighbor. You may enter a wall at most once in the entire route.",
    format: "Read rows and columns, then one string per row with . for open cells and # for walls. Print the minimum moves, or −1 if no route exists.",
    constraints: "1 ≤ rows, columns ≤ 120. The start and end are open.",
    input: "3 4\n..##\n#.#.\n.#..\n",
    output: "5\n",
    hints: ["Each position has up to two different future options depending on the pass.", "Keep visited distances indexed by position and spent flag.", "Count entering a wall as one use of the pass. Every legal move still costs one."],
  },
  code: {
    c: `#include <stdio.h>

enum { MAX_SIDE = 120 };
static const int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
static char grid[MAX_SIDE][MAX_SIDE + 1];
static int distance[2 * MAX_SIDE * MAX_SIDE], queue[2 * MAX_SIDE * MAX_SIDE];

int main(void) {
    int rows, cols;
    if (scanf("%d%d", &rows, &cols) != 2) return 0;
    for (int r = 0; r < rows; r++) scanf("%120s", grid[r]);
    for (int i = 0; i < 2 * rows * cols; i++) distance[i] = -1;
    int head = 0, tail = 0;
    queue[tail++] = 0;
    distance[0] = 0;
    while (head < tail) {
        int state = queue[head++], cell = state / 2, spent = state % 2;
        if (cell == rows * cols - 1) {
            printf("%d\\n", distance[state]);
            return 0;
        }
        for (int d = 0; d < 4; d++) {
            int r = cell / cols + dr[d], c = cell % cols + dc[d];
            if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
            int used = spent + (grid[r][c] == '#');
            if (used > 1) continue;
            int next = 2 * (r * cols + c) + used;
            if (distance[next] != -1) continue;
            distance[next] = distance[state] + 1;
            queue[tail++] = next;
        }
    }
    puts("-1");
    return 0;
}`,
    python: `import sys
from collections import deque

rows, cols = map(int, sys.stdin.readline().split())
grid = [sys.stdin.readline().strip() for _ in range(rows)]
distance = [[[-1, -1] for _ in range(cols)] for _ in range(rows)]
distance[0][0][0] = 0
queue = deque([(0, 0, 0)])
while queue:
    r, c, spent = queue.popleft()
    steps = distance[r][c][spent]
    if (r, c) == (rows - 1, cols - 1):
        print(steps)
        break
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if not (0 <= nr < rows and 0 <= nc < cols):
            continue
        used = spent + (grid[nr][nc] == "#")
        if used <= 1 and distance[nr][nc][used] == -1:
            distance[nr][nc][used] = steps + 1
            queue.append((nr, nc, used))
else:
    print(-1)`,
    java: `import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    record State(int row, int col, int spent) {}

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int rows = in.nextInt(), cols = in.nextInt();
        String[] grid = new String[rows];
        int[][][] distance = new int[rows][cols][2];
        for (int r = 0; r < rows; r++) {
            grid[r] = in.next();
            for (int[] cell : distance[r]) Arrays.fill(cell, -1);
        }
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        ArrayDeque<State> queue = new ArrayDeque<>();
        queue.add(new State(0, 0, 0));
        distance[0][0][0] = 0;
        while (!queue.isEmpty()) {
            State current = queue.remove();
            int steps = distance[current.row()][current.col()][current.spent()];
            if (current.row() == rows - 1 && current.col() == cols - 1) {
                System.out.println(steps);
                return;
            }
            for (int d = 0; d < 4; d++) {
                int r = current.row() + dr[d], c = current.col() + dc[d];
                if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
                int used = current.spent() + (grid[r].charAt(c) == '#' ? 1 : 0);
                if (used > 1 || distance[r][c][used] != -1) continue;
                distance[r][c][used] = steps + 1;
                queue.add(new State(r, c, used));
            }
        }
        System.out.println(-1);
    }
}`,
  },
}]);
