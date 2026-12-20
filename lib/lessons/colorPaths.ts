import { defineTopics } from "./define.ts";

export const colorPaths = defineTopics([{
  id:"color-path-score",stage:14,minutes:30,
  title:"Coding mock: Most frequent color on a path",
  objective:"Propagate color counts in topological order and detect cycles even outside the highest-scoring component.",
  prerequisites:"Directed graphs, indegrees and dynamic programming on a DAG.",
  analogy:"Two hiking trails meet at a signpost. A hiker arriving there took just one trail. Save the best trail for each color of flower separately.",
  explanation:"Give each vertex a row of 26 counts. Queue all vertices with no incoming edges. On removing u, increment its own color once and update the best score. For every arrow u to v, offer each count to v using a maximum. When all of v’s predecessors finish, its row is ready. If the queue drains before n removals, report a cycle.",
  invariant:"Just before counting a ready vertex, each color entry is the greatest count for that color over paths ending at any predecessor, or zero for a fresh start. Appending this vertex changes only its own color. Each entry can come from a different path. Unprocessed vertices after the queue drains have remaining predecessors, so following them backward must repeat a vertex.",
  pseudocode:"queue all sources and clear the count rows\nwhile queue is nonempty:\n  pop u and count its color in row[u]\n  update answer from row[u]\n  for each u → v:\n    row[v] = elementwise max of row[v] and row[u]\n    decrease indegree[v], queue v when zero\nreturn answer if all processed else −1",
  time:"O(26 × (n + m)) for a fixed alphabet",
  space:"O(26n + m) for counts, adjacency lists and the queue",
  trace:[
    ["Colors a b a c a · start at 0","Read colors in vertex order. The diagram follows just the a column. Vertex 0 is the only source and contributes the first a."],
    ["Split · 1 carries one, 2 carries two","Vertex 1 is b, so it preserves one a. Vertex 2 is a, so it raises its count to two. Both can reach vertex 3."],
    ["Merge at 3 · keep two","The c at 3 leaves the a count unchanged. A path arrives through either 1 or 2. Taking the larger offer preserves the route through 2."],
    ["Finish at 4 · score three","Vertex 4 is a. The path 0 → 2 → 3 → 4 spells aaca, so a occurs three times. All five vertices were processed, ruling out a cycle."],
  ],
  misconception:"Adding counts from two incoming branches invents a path that visits both branches before their merge.",
  debug:"Include a disconnected two-vertex cycle beside a long path. Processing the path alone must still lead to −1.",
  fill:"Why can two different color entries at the same vertex describe different paths?",
  edgeCases:["One isolated vertex scores one.","A self-loop is a cycle.","A cycle in any component invalidates the graph."],
  revision:"Trace the b column at vertex 3 and explain why a different branch supplies its maximum.",
  further:"Store a predecessor per vertex and color to recover a path attaining the final score.",
  quiz:{question:"Two incoming paths offer four and two red vertices. The merge vertex is red. What is its best red count?",answers:["7","5","4"],correct:1,feedback:"Choose the better incoming path and count the merge once. Four plus one gives five."},
  practice:{
    title:"Trail color score",
    description:"Each vertex has a lowercase English color. A path scores the frequency of its most common color. Find the greatest score over all nonempty directed paths. If the graph contains any directed cycle, print −1 instead.",
    format:"Read n m, a string of n colors in vertex order, then m directed edges u v. Print the score or −1.",
    constraints:"1 ≤ n ≤ 500, 0 ≤ m ≤ 2000. Vertices are numbered 0 through n−1. Self-loops are possible.",
    input:"5 5\nabaca\n0 1\n0 2\n1 3\n2 3\n3 4\n",output:"3\n",
    hints:["Keep a separate maximum for each possible winning color.","Process a town only once every incoming edge has contributed. Count how many towns finish."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[500], to[2000], nextEdge[2000], degree[500], dp[500][26];
int main(void) {
    int n, m, q[500], count = 0, best = 0;
    char color[501];
    if (scanf("%d%d%500s", &n, &m, color) != 3) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        to[i] = v;
        nextEdge[i] = head[u];
        head[u] = i;
        degree[v]++;
    }
    for (int i = 0; i < n; i++)
        if (!degree[i]) q[count++] = i;
    for (int i = 0; i < count; i++) {
        int u = q[i];
        dp[u][color[u]-'a']++;
        for (int c = 0; c < 26; c++)
            if (dp[u][c] > best) best = dp[u][c];
        for (int e = head[u]; e != -1; e = nextEdge[e]) {
            int v = to[e];
            for (int c = 0; c < 26; c++)
                if (dp[u][c] > dp[v][c]) dp[v][c] = dp[u][c];
            if (--degree[v] == 0) q[count++] = v;
        }
    }
    printf("%d\n", count == n ? best : -1);
    return 0;
}`,
    python:String.raw`from collections import deque
import sys

it = iter(sys.stdin.read().split())
n, m, color = int(next(it)), int(next(it)), next(it)
adj = [[] for _ in range(n)]
degree = [0] * n
for _ in range(m):
    u, v = int(next(it)), int(next(it))
    adj[u].append(v)
    degree[v] += 1
q = deque(u for u in range(n) if degree[u] == 0)
dp = [[0] * 26 for _ in range(n)]
seen = best = 0
while q:
    u = q.popleft()
    seen += 1
    dp[u][ord(color[u])-ord('a')] += 1
    best = max(best, max(dp[u]))
    for v in adj[u]:
        for c in range(26):
            dp[v][c] = max(dp[v][c], dp[u][c])
        degree[v] -= 1
        if degree[v] == 0:
            q.append(v)
print(best if seen == n else -1)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        String color = in.next();
        List<List<Integer>> adj = new ArrayList<>();
        int[] degree = new int[n];
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            adj.get(u).add(v);
            degree[v]++;
        }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (degree[i] == 0) q.add(i);
        int[][] dp = new int[n][26];
        int seen = 0, best = 0;
        while (!q.isEmpty()) {
            int u = q.remove();
            seen++;
            dp[u][color.charAt(u)-'a']++;
            for (int value : dp[u]) best = Math.max(best, value);
            for (int v : adj.get(u)) {
                for (int c = 0; c < 26; c++)
                    dp[v][c] = Math.max(dp[v][c], dp[u][c]);
                if (--degree[v] == 0) q.add(v);
            }
        }
        System.out.println(seen == n ? best : -1);
    }
}`,
  },
}]);
