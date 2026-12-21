import { defineTopics } from "./define.ts";

export const forbiddenTurns = defineTopics([{
  id:"forbidden-turns",stage:14,minutes:30,
  title:"Coding mock: Navigate forbidden turns",
  objective:"Find the shortest legal walk when each restriction depends on three consecutive towns.",
  prerequisites:"BFS, directed adjacency and visited states.",
  analogy:"A driver approaching a junction from the north cannot turn left. Another driver arriving from the west may use that same exit. The approach matters.",
  explanation:"Search states (p,u), where p is the previous town and u the current one. Start at (n,0), using n as a sentinel for no previous town. For each arrow u → v, skip the move if (p,u,v) is forbidden. Otherwise enter (u,v) if this ordered pair is new. The first dequeued state at the goal gives the fewest moves.",
  invariant:"The next legal exits depend only on the last two towns. Two walks ending with that same pair have identical possible continuations, so keeping the first BFS arrival is sufficient. Every legal walk corresponds to a path of equal length in this state graph and each transition respects exactly one turn constraint.",
  pseudocode:"queue (none,0) at distance zero\nwhile queue has work:\n  pop (p,u)\n  if u is the goal: return distance[p,u]\n  for each u → v:\n    skip forbidden (p,u,v) or visited (u,v)\n    set distance[u,v] = distance[p,u] + 1\n    queue (u,v)\nreturn −1",
  time:"O(n³ + m + k) including initialization of the turn table and scanning possible next towns",
  space:"O(n³) for a dense forbidden-turn table and O(n²) for the BFS states",
  trace:[
    ["Start at 0 · forbid 0 → 1 → 3","The turn restriction applies to the complete triple. The individual roads 0 → 1 and 1 → 3 are still usable in other contexts."],
    ["One move · states (0,1) and (0,2)","Both outgoing roads from 0 are legal. At state (0,1), the exit to 3 completes the banned triple. The dashed road is blocked for this arrival only."],
    ["Two moves · state (2,1)","Travel 0 → 2 → 1. The last two towns now differ from the earlier arrival at 1. Pin vertex 1 to compare the arrival times along the highlighted walks."],
    ["Three moves · state (1,3)","The new triple 2 → 1 → 3 is allowed. Following 0 → 2 → 1 → 3 costs three moves. The only two-move shortcut violates the turn rule."],
  ],
  misconception:"Marking an entire town visited after its first arrival loses alternative approaches that permit new exits.",
  debug:"Test a direct road from start to goal. With only two towns in the walk, no triple restriction can apply yet.",
  fill:"Which ordered pair becomes the next state after moving from (p,u) along u → v?",
  edgeCases:["The first move has no preceding town.","A legal walk may revisit a town.","The reverse of a banned turn is a separate rule."],
  revision:"Remove the ban and list the first goal state reached by BFS. Explain why the same state can have a different distance.",
  further:"Save predecessor pairs to reconstruct the complete legal walk.",
  quiz:{question:"Only 0 → 1 → 3 is banned. From state (2,1), can we move to 3 along an existing road?",answers:["Yes","No","Only on the first visit"],correct:0,feedback:"The active triple would be 2 → 1 → 3. Its first town differs from the forbidden one."},
  practice:{
    title:"Route around turn bans",
    description:"Find the fewest directed road traversals from town 0 to town n−1. No three consecutive towns may match any listed ordered triple. Revisits are allowed.",
    format:"Read n m k, then m directed pairs u v and k forbidden triples p u v. Print the minimum moves, or −1 if impossible.",
    constraints:"2 ≤ n ≤ 60, 0 ≤ m,k ≤ 1000. IDs are 0 through n−1. Roads have distinct endpoints.",
    input:"4 4 1\n0 1\n0 2\n2 1\n1 3\n0 1 3\n",output:"3\n",
    hints:["Keep the town you arrived from in your visited key.","Use n as the previous town at the start. Queue each ordered pair at most once."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int road[60][60], ban[61][60][60], dist[61][60], q[3601];
int main(void) {
    int n, m, k;
    if (scanf("%d%d%d", &n, &m, &k) != 3) return 1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        road[u][v] = 1;
    }
    for (int i = 0; i < k; i++) {
        int p, u, v;
        if (scanf("%d%d%d", &p, &u, &v) != 3) return 1;
        ban[p][u][v] = 1;
    }
    for (int p = 0; p <= n; p++)
        for (int u = 0; u < n; u++) dist[p][u] = -1;
    dist[n][0] = 0;
    q[0] = n*n;
    int count = 1;
    for (int i = 0; i < count; i++) {
        int p = q[i]/n, u = q[i]%n;
        if (u == n-1) {
            printf("%d\n", dist[p][u]);
            return 0;
        }
        for (int v = 0; v < n; v++) {
            if (!road[u][v] || ban[p][u][v] || dist[u][v] != -1) continue;
            dist[u][v] = dist[p][u]+1;
            q[count++] = u*n+v;
        }
    }
    puts("-1");
    return 0;
}`,
    python:String.raw`from collections import deque
import sys

it = iter(map(int, sys.stdin.read().split()))
n, m, k = next(it), next(it), next(it)
road = [[False] * n for _ in range(n)]
for _ in range(m):
    u, v = next(it), next(it)
    road[u][v] = True
ban = [[[False] * n for _ in range(n)] for _ in range(n+1)]
for _ in range(k):
    p, u, v = next(it), next(it), next(it)
    ban[p][u][v] = True
dist = [[-1] * n for _ in range(n+1)]
dist[n][0] = 0
q = deque([(n, 0)])
while q:
    p, u = q.popleft()
    if u == n-1:
        print(dist[p][u])
        break
    for v in range(n):
        if road[u][v] and not ban[p][u][v] and dist[u][v] == -1:
            dist[u][v] = dist[p][u]+1
            q.append((u, v))
else:
    print(-1)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        boolean[][] road = new boolean[n][n];
        boolean[][][] ban = new boolean[n+1][n][n];
        for (int i = 0; i < m; i++) road[in.nextInt()][in.nextInt()] = true;
        for (int i = 0; i < k; i++) ban[in.nextInt()][in.nextInt()][in.nextInt()] = true;
        int[][] dist = new int[n+1][n];
        for (int[] row : dist) Arrays.fill(row, -1);
        Queue<Integer> q = new ArrayDeque<>();
        dist[n][0] = 0;
        q.add(n*n);
        while (!q.isEmpty()) {
            int state = q.remove(), p = state/n, u = state%n;
            if (u == n-1) {
                System.out.println(dist[p][u]);
                return;
            }
            for (int v = 0; v < n; v++) {
                if (!road[u][v] || ban[p][u][v] || dist[u][v] != -1) continue;
                dist[u][v] = dist[p][u]+1;
                q.add(u*n+v);
            }
        }
        System.out.println(-1);
    }
}`,
  },
}]);
