import { defineTopics } from "./define.ts";

export const interviewRouting = defineTopics([{
  id:"discounted-route", stage:14, minutes:30,
  title:"Coding mock: discounted route",
  objective:"Use forward and reverse shortest paths to place one half-price ticket on the best route.",
  prerequisites:"Directed graphs, Dijkstra’s algorithm and integer division.",
  analogy:"You have one coupon. A more expensive itinerary can become the best deal if most of its cost is concentrated in a single ticket.",
  explanation:"Run Dijkstra from 0 and again from the destination on the reversed graph. The second pass prices the trip from each vertex to the destination in the original direction. Try each directed edge u → v as the coupon edge. Add the price to reach u, half the edge price rounded down and the price from v to the end. Include the undiscounted route as well.",
  invariant:"Fixing the discounted edge separates the walk into two ordinary shortest-path problems. Replacing either part by a cheaper walk cannot invalidate the coupon. Every eligible route either skips the coupon or has one such edge. A cheaper parallel edge is at least as good in both roles.",
  pseudocode:"from = dijkstra(graph, 0)\nto = dijkstra(transpose(graph), n − 1)\nbest = from[n − 1]\nfor each edge (u, v, w) with finite prefix and suffix:\n  best = min(best, from[u] + floor(w/2) + to[v])\nreturn best or -1",
  time:"O(n² + m) for two dense Dijkstra passes and the edge scan",
  space:"O(n²) for the adjacency matrix",
  trace:[
    ["Full prices from 0 · [0, 4, 1, 8]","The upper route costs 4 + 4. The lower one costs 1 + 9."],
    ["Prices to 3 · [8, 4, 9, 0]","Start from 3 and traverse reversed edges. The value at 2 is the forward price to get from 2 to 3."],
    ["Discount either upper edge · 2 + 4 = 6","The upper route saves two units regardless of which edge gets the coupon."],
    ["Discount 2 → 3 · 1 + 4 + 0 = 5","Half of 9 rounds down to 4. The lower route wins despite its larger original fare."],
  ],
  misconception:"Discounting only the edges on an ordinary shortest path can miss a cheaper route.",
  debug:"On the sample, check that the reverse search reports 9 at vertex 2. A forward search from 3 would leave 2 unreachable.",
  fill:"Why is it safe to minimize the prefix and suffix separately after fixing the coupon edge?",
  edgeCases:["An empty trip from 0 to itself costs zero.", "A fare of 1 becomes zero.", "Ignore unreachable prefixes and suffixes."],
  revision:"Explain what each distance array means in the original graph before writing the final scan.",
  further:"Model two coupons with three layers of states and decide whether a ticket can use two coupons.",
  quiz:{question:"Which route wins after one discount, fares [4, 4] or [1, 9]?",answers:["[4, 4]","[1, 9]","They tie"],correct:1,feedback:"The best totals are 6 and 5 respectively. Rounding down matters."},
  practice:{
    title:"Place one half-price ticket",
    description:"Travel from 0 to n − 1 using directed tickets. At most once, you may replace a single fare w with floor(w / 2). Find the cheapest possible total.",
    format:"Read n and m, then m triples u v w for tickets from u to v. Print the minimum cost or -1 if the destination is unreachable.",
    constraints:"1 ≤ n ≤ 100, 0 ≤ m ≤ 300, 0 ≤ u, v < n and 1 ≤ w ≤ 10⁶. Multiple tickets may connect the same pair.",
    input:"4 4\n0 1 4\n1 3 4\n0 2 1\n2 3 9\n",output:"5\n",
    hints:["The cheapest full-price itinerary may change after applying the coupon.","Precompute ordinary distances from the start and to the end, then try each ticket."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000000

static int n, fare[100][100];

static void distances(int start, int reverse, int d[]) {
    int done[100] = {0};
    for (int i = 0; i < n; i++) d[i] = INF;
    d[start] = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && (u < 0 || d[i] < d[u])) u = i;
        if (u < 0 || d[u] == INF) break;
        done[u] = 1;
        for (int v = 0; v < n; v++) {
            int w = reverse ? fare[v][u] : fare[u][v];
            if (w && d[u] + w < d[v]) d[v] = d[u] + w;
        }
    }
}

int main(void) {
    int m, from[100], to[100];
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < m; i++) {
        int u, v, w;
        if (scanf("%d%d%d", &u, &v, &w) != 3) return 1;
        if (!fare[u][v] || w < fare[u][v]) fare[u][v] = w;
    }
    distances(0, 0, from);
    distances(n - 1, 1, to);
    int best = from[n - 1];
    for (int u = 0; u < n; u++) {
        for (int v = 0; v < n; v++) {
            if (!fare[u][v] || from[u] == INF || to[v] == INF) continue;
            int cost = from[u] + fare[u][v] / 2 + to[v];
            if (cost < best) best = cost;
        }
    }
    printf("%d\n", best == INF ? -1 : best);
    return 0;
}`,
    python:String.raw`import sys
from math import inf

data = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(data), next(data)
fare = [[inf] * n for _ in range(n)]
for _ in range(m):
    u, v, w = next(data), next(data), next(data)
    fare[u][v] = min(fare[u][v], w)

def distances(start, graph):
    d = [inf] * n
    d[start] = 0
    left = set(range(n))
    while left:
        u = min(left, key=d.__getitem__)
        if d[u] == inf:
            break
        left.remove(u)
        for v in left:
            d[v] = min(d[v], d[u] + graph[u][v])
    return d

prefix = distances(0, fare)
suffix = distances(n - 1, list(zip(*fare)))
best = prefix[-1]
for u in range(n):
    for v in range(n):
        if fare[u][v] != inf:
            best = min(best, prefix[u] + fare[u][v] // 2 + suffix[v])
print(-1 if best == inf else best)`,
    java:String.raw`import java.util.*;

public class Main {
    static final int INF = 1000000000;

    static int[] distances(int[][] fare, int start, boolean reverse) {
        int n = fare.length;
        boolean[] done = new boolean[n];
        int[] d = new int[n];
        Arrays.fill(d, INF);
        d[start] = 0;
        for (int step = 0; step < n; step++) {
            int u = -1;
            for (int i = 0; i < n; i++)
                if (!done[i] && (u < 0 || d[i] < d[u])) u = i;
            if (u < 0 || d[u] == INF) break;
            done[u] = true;
            for (int v = 0; v < n; v++) {
                int w = reverse ? fare[v][u] : fare[u][v];
                if (w > 0) d[v] = Math.min(d[v], d[u] + w);
            }
        }
        return d;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[][] fare = new int[n][n];
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt(), w = in.nextInt();
            if (fare[u][v] == 0 || w < fare[u][v]) fare[u][v] = w;
        }
        int[] from = distances(fare, 0, false);
        int[] to = distances(fare, n - 1, true);
        int best = from[n - 1];
        for (int u = 0; u < n; u++) {
            for (int v = 0; v < n; v++) {
                if (fare[u][v] == 0 || from[u] == INF || to[v] == INF) continue;
                best = Math.min(best, from[u] + fare[u][v] / 2 + to[v]);
            }
        }
        System.out.println(best == INF ? -1 : best);
    }
}`,
  },
}, {
  id:"parallel-build-schedule", stage:14, minutes:30,
  title:"Coding mock: parallel build schedule",
  objective:"Find the earliest finish time of a dependency graph with unlimited parallel workers.",
  prerequisites:"Indegrees, queues and topological order.",
  analogy:"After compiling the shared core, two teams can build separate modules at once. Packaging waits for the slower team.",
  explanation:"Give every task an initial finish time equal to its own duration. Queue every task with no prerequisites. When u leaves the queue, offer finish[u] plus the duration of each dependent v to finish[v]. Take the maximum across offers. Release v only when its last incoming dependency has been processed. If tasks remain unprocessed, a cycle blocks completion.",
  invariant:"Each queued task has received a finish time from every predecessor. No valid start can precede the last prerequisite finish. Unlimited workers let the task start at exactly that moment. Induction over the queue gives the earliest possible completion time for every task.",
  pseudocode:"finish = copy of durations\nqueue all tasks with indegree zero\nwhile queue has tasks:\n  remove u and count it\n  for each edge u → v:\n    finish[v] = max(finish[v], finish[u] + duration[v])\n    decrease indegree[v] and enqueue v if zero\nreturn max(finish) if all tasks ran, otherwise -1",
  time:"O(n + m) for one visit per task and dependency",
  space:"O(n + m) for adjacency lists, counters, times and queue",
  trace:[
    ["Durations [2, 5, 3, 2] · ready [0]","Task 0 has no prerequisites. The other three tasks wait."],
    ["Task 0 ends at 2 · ready [1, 2]","Both branches start at time 2. Tasks 1 and 2 will finish at 7 and 5 respectively."],
    ["Task 3 must wait until max(7, 5) = 7","The faster branch cannot release packaging on its own. Both dependencies must be satisfied."],
    ["Task 3 finishes at 7 + 2 = 9","The chain 0 → 1 → 3 controls the total. The work on task 2 fits inside the time spent on task 1."],
  ],
  misconception:"Adding the durations of independent prerequisites assumes that only one worker is available.",
  debug:"Try one independent job alongside a cycle. The independent job can run, but reporting its time as the answer would ignore the blocked tasks.",
  fill:"Why must you take the maximum of the prerequisite finish times before adding the task duration?",
  edgeCases:["Independent tasks all start at time zero.", "A cycle anywhere prevents completion.", "The last task in queue order need not finish last."],
  revision:"Distinguish the counter that determines readiness from the maximum that determines start time.",
  further:"Record which incoming edge set each maximum, then recover one critical path.",
  quiz:{question:"A task takes 4 minutes and needs two modules that finish at minutes 5 and 9. When can it finish?",answers:["13","9","18"],correct:0,feedback:"Both modules are ready at 9. Four more minutes brings the total to 13."},
  practice:{
    title:"Schedule a parallel build",
    description:"Tasks numbered 0 to n − 1 run on unlimited workers. Each task must wait for all of its prerequisites to finish. Find the earliest time when all tasks can be complete.",
    format:"Read n and m, then n durations, then m pairs u v meaning u must finish before v starts. Print the minimum completion time, or -1 if any dependency cycle exists.",
    constraints:"1 ≤ n ≤ 200, 0 ≤ m ≤ 600, 0 ≤ u, v < n and 1 ≤ duration ≤ 10⁶. Self-dependencies are possible.",
    input:"4 4\n2 5 3 2\n0 1\n0 2\n1 3\n2 3\n",output:"9\n",
    hints:["Which tasks can start together at time zero?","Keep the latest prerequisite finish time and a separate count of unmet dependencies."],
  },
  code:{
    c:String.raw`#include <stdio.h>

int main(void) {
    int n, m, time[200], finish[200], degree[200] = {0};
    int head[200], next[600], to[600], queue[200];
    int front = 0, end = 0, best = 0;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &time[i]) != 1) return 1;
        finish[i] = time[i];
        head[i] = -1;
    }
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        degree[v]++;
        to[i] = v;
        next[i] = head[u];
        head[u] = i;
    }
    for (int i = 0; i < n; i++)
        if (!degree[i]) queue[end++] = i;
    while (front < end) {
        int u = queue[front++];
        if (finish[u] > best) best = finish[u];
        for (int i = head[u]; i != -1; i = next[i]) {
            int v = to[i], offer = finish[u] + time[v];
            if (offer > finish[v]) finish[v] = offer;
            if (--degree[v] == 0) queue[end++] = v;
        }
    }
    printf("%d\n", front == n ? best : -1);
    return 0;
}`,
    python:String.raw`import sys
from collections import deque

data = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(data), next(data)
duration = [next(data) for _ in range(n)]
edges = [[] for _ in range(n)]
degree = [0] * n
for _ in range(m):
    u, v = next(data), next(data)
    edges[u].append(v)
    degree[v] += 1

finish = duration.copy()
ready = deque(i for i in range(n) if degree[i] == 0)
count = 0
while ready:
    u = ready.popleft()
    count += 1
    for v in edges[u]:
        finish[v] = max(finish[v], finish[u] + duration[v])
        degree[v] -= 1
        if degree[v] == 0:
            ready.append(v)
print(max(finish) if count == n else -1)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[] time = new int[n], degree = new int[n];
        List<List<Integer>> edges = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            time[i] = in.nextInt();
            edges.add(new ArrayList<>());
        }
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            edges.get(u).add(v);
            degree[v]++;
        }
        int[] finish = time.clone();
        Queue<Integer> ready = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (degree[i] == 0) ready.add(i);
        int count = 0, best = 0;
        while (!ready.isEmpty()) {
            int u = ready.remove();
            count++;
            best = Math.max(best, finish[u]);
            for (int v : edges.get(u)) {
                finish[v] = Math.max(finish[v], finish[u] + time[v]);
                if (--degree[v] == 0) ready.add(v);
            }
        }
        System.out.println(count == n ? best : -1);
    }
}`,
  },
}]);
