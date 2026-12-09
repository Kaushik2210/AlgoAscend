import { defineTopics } from "./define.ts";

export const interviewServiceStations = defineTopics([{
  id: "nearest-service-station-multi-source-bfs",
  stage: 14,
  minutes: 30,
  title: "Coding mock: nearest service station with multi-source BFS",
  objective: "Compute distances from many sources in one search and account for unreachable cells.",
  prerequisites: "Breadth-first search, grid neighbors, and queues.",
  analogy: "Every service station sends out a crew at the same time. The first crew to reach each block has taken the shortest available route.",
  explanation: "Put every station in the same queue at distance zero before visiting any neighbors. Expand through walkable cells in distance order, recording each cell on first discovery. Count walkable cells still unvisited and track the largest distance among visited cells.",
  invariant: "The queue processes cells in nondecreasing distance from the nearest source. Each discovered cell has a route of its assigned length. If a shorter route existed, the preceding cell on that route would have been expanded earlier and discovered it sooner.",
  pseudocode: "dist = −1 for all cells\nset all station distances to 0 and enqueue all stations\nwhile queue is nonempty:\n  cell = pop_front()\n  for each walkable neighbor with dist −1:\n    dist[neighbor] = dist[cell] + 1\n    push_back(neighbor)\nreturn largest finite distance or −1, and count unvisited walkable cells",
  time: "O(rows × columns) to scan and traverse the grid",
  space: "O(rows × columns) for distances and the queue",
  trace: [
    ["Grid S..# / .#.. / ...S", "The stations in opposite corners both begin at distance zero."],
    ["Distance 1", "The top-left station reaches (1,2) and (2,1). The bottom-right station reaches (2,4) and (3,3). Coordinates are one-based."],
    ["Distance 2", "The waves reach the remaining four walkable cells. The wall positions are never enqueued."],
    ["Output 2 0", "The farthest walkable cell is two moves from its nearest station, and none is isolated."],
  ],
  misconception: "Finishing a BFS from one station before starting another does not guarantee the first visited distance is the nearest.",
  debug: "Put a station at each end of S...S. The farthest distance is 2 even though a search from just one end would reach the other station at distance 4.",
  fill: "Why must a cell be marked when enqueued instead of waiting until it is dequeued?",
  edgeCases: ["With no stations, every walkable cell is unreachable.", "An all-wall grid has no reachable or unreachable walkable cells.", "A grid containing only stations has maximum distance zero."],
  revision: "Explain why one queue handles all stations and why revisiting a cell is unnecessary.",
  further: "Use multi-source Dijkstra when crossing different cells incurs different nonnegative costs.",
  quiz: {
    question: "What should be in the queue before expanding the first cell?",
    answers: ["All stations at distance zero", "Only the first station", "Every walkable cell at distance one"],
    correct: 0,
    feedback: "Starting all stations together makes the first discovery a shortest route from the nearest station.",
  },
  practice: {
    title: "Audit service coverage",
    description: "Find the largest finite distance from any walkable cell to its nearest station and the number of unreachable walkable cells. Stations count as walkable at distance zero. Each orthogonal move costs one.",
    format: "Read rows and columns, then the grid. S marks a station, . marks another walkable cell, and # marks a wall. Print two integers: the maximum finite distance (−1 when none exists) and the number of unreachable walkable cells.",
    constraints: "1 ≤ rows, columns ≤ 120.",
    input: "3 4\nS..#\n.#..\n...S\n",
    output: "2 0\n",
    hints: ["Seed the same queue with every station before processing neighbors.", "Mark a cell when enqueuing it so it enters the queue once.", "Walls never contribute to the unreachable count."],
  },
  code: {
    c: `#include <stdio.h>

enum { LIMIT = 120, CELLS = LIMIT * LIMIT };
static char grid[LIMIT][LIMIT + 1];
static int distance[CELLS], queue[CELLS];

int main(void) {
    int rows, cols;
    if (scanf("%d%d", &rows, &cols) != 2) return 0;
    int head = 0, tail = 0, walkable = 0, farthest = -1;
    for (int r = 0; r < rows; r++) {
        scanf("%120s", grid[r]);
        for (int c = 0; c < cols; c++) {
            int cell = r * cols + c;
            distance[cell] = -1;
            if (grid[r][c] != '#') walkable++;
            if (grid[r][c] == 'S') {
                distance[cell] = 0;
                queue[tail++] = cell;
            }
        }
    }
    const int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    while (head < tail) {
        int cell = queue[head++];
        farthest = distance[cell];
        for (int d = 0; d < 4; d++) {
            int r = cell / cols + dr[d], c = cell % cols + dc[d];
            if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] == '#') continue;
            int next = r * cols + c;
            if (distance[next] != -1) continue;
            distance[next] = farthest + 1;
            queue[tail++] = next;
        }
    }
    printf("%d %d\\n", farthest, walkable - tail);
    return 0;
}`,
    python: `import sys
from collections import deque

rows, cols = map(int, sys.stdin.readline().split())
grid = [sys.stdin.readline().strip() for _ in range(rows)]
distance = [[-1] * cols for _ in range(rows)]
queue = deque()
walkable = 0
for r, row in enumerate(grid):
    walkable += cols - row.count("#")
    for c, marker in enumerate(row):
        if marker == "S":
            distance[r][c] = 0
            queue.append((r, c))
farthest = -1
while queue:
    r, c = queue.popleft()
    walkable -= 1
    farthest = distance[r][c]
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if (0 <= nr < rows and 0 <= nc < cols and
                grid[nr][nc] != "#" and distance[nr][nc] == -1):
            distance[nr][nc] = farthest + 1
            queue.append((nr, nc))
print(farthest, walkable)`,
    java: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int rows = in.nextInt(), cols = in.nextInt();
        String[] grid = new String[rows];
        int[] distance = new int[rows * cols], queue = new int[distance.length];
        Arrays.fill(distance, -1);
        int head = 0, tail = 0, walkable = 0, farthest = -1;
        for (int r = 0; r < rows; r++) {
            grid[r] = in.next();
            for (int c = 0; c < cols; c++) {
                char marker = grid[r].charAt(c);
                if (marker != '#') walkable++;
                if (marker == 'S') {
                    int cell = r * cols + c;
                    distance[cell] = 0;
                    queue[tail++] = cell;
                }
            }
        }
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        while (head < tail) {
            int cell = queue[head++];
            farthest = distance[cell];
            for (int d = 0; d < 4; d++) {
                int r = cell / cols + dr[d], c = cell % cols + dc[d];
                if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r].charAt(c) == '#') continue;
                int next = r * cols + c;
                if (distance[next] != -1) continue;
                distance[next] = farthest + 1;
                queue[tail++] = next;
            }
        }
        System.out.println(farthest + " " + (walkable - tail));
    }
}`,
  },
}]);
