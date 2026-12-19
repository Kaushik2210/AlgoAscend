import { defineTopics } from "./define.ts";

export const busTransfers = defineTopics([{
  id:"bus-transfers",stage:14,minutes:30,
  title:"Coding mock: Fewest buses",
  objective:"Minimize boardings by searching a graph whose vertices are bus lines and whose edges are possible transfers.",
  prerequisites:"Breadth-first search, sets and graph modeling.",
  analogy:"On a transit map you can follow one colored line through many stops without paying for another ride. Only changing the line adds a boarding.",
  explanation:"Treat each line as a vertex. Two lines are adjacent when they share a stop. Store a membership table so each pair of lines can be checked for a common stop during BFS. Put every line serving the start in the queue at distance 1. Each transfer adds one boarding. Finish when a dequeued line serves the goal. If the stops coincide, no bus is needed.",
  invariant:"A journey using b buses corresponds to a chain of b line vertices sharing consecutive stops. Conversely, repeated service lets a passenger ride to each transfer in such a chain. BFS processes all starting lines together in increasing boarding count, so the first goal line gives the minimum.",
  pseudocode:"if start equals goal: return 0\nqueue all lines containing start with distance 1\nwhile queue has a line u:\n  if u contains goal: return distance[u]\n  for each unseen line v:\n    if u and v share a stop:\n      distance[v] = distance[u] + 1\n      enqueue v\nreturn −1",
  time:"O(n² × S + L) for n lines, S possible stop IDs and L listed stops",
  space:"O(n × S + n) for line membership, the queue and distances",
  trace:[
    ["One boarding · line 0","Travel from stop 1 to stop 12. Line 0 serves 1 and 4. Line 1 serves 4 and 7. Lines 2 and 3 go from 7 to 9 and 12 respectively. Vertices show lines and edge labels show stops."],
    ["Two boardings · line 1","Change at stop 4. Riding to 7 on line 1 adds no further boarding. Two new lines are available at that stop."],
    ["Three boardings · lines 2 and 3","Mark both neighbors at distance 3. They share stop 7 with each other too. That extra connection cannot improve either distance."],
    ["Finish on line 3 · answer 3","Only line 3 reaches stop 12. Take lines 0, 1 and 3. The trip has two transfers but three boardings because you count the first bus."],
  ],
  misconception:"BFS on consecutive stops minimizes stop-to-stop hops. A single long bus ride can beat a shorter trip with several changes.",
  debug:"Give two lines the same starting stop and put the destination only on the second. Both lines must enter the initial queue.",
  fill:"Why does the first BFS layer have boarding count one?",
  edgeCases:["Identical start and goal need zero buses.","The initial stop might have no service.","Two lines may share more than one transfer stop."],
  revision:"Explain why every edge of the line graph describes a feasible change of bus.",
  further:"Build an index from stops to serving lines and process each transfer stop only once.",
  quiz:{question:"You board one bus, ride seven stops, and transfer once. How many boardings did you make?",answers:["1","2","8"],correct:1,feedback:"Count the first bus and the one you transfer to. The number of stops on either bus does not change the fare count."},
  practice:{
    title:"Count the boardings",
    description:"Each bus line cycles through its listed stops forever. Once aboard you can reach any listed stop. Transfer only at a common stop. Find the fewest buses you must board from start to goal.",
    format:"Read n start goal. For each of n lines read its stop count followed by its stop IDs. Print the minimum boardings, 0 if already there, or −1 if unreachable.",
    constraints:"0 ≤ n ≤ 100, stop IDs are 0 through 499, and each line lists between 1 and 50 stops.",
    input:"4 1 12\n2 1 4\n2 4 7\n2 7 9\n2 7 12\n",output:"3\n",
    hints:["Search over bus lines. A transfer is possible whenever two lines share at least one stop.","Initialize all lines serving the starting stop together and mark each line on discovery."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int serves[100][500], dist[100], q[100];
int main(void) {
    int n, start, goal, head = 0, tail = 0;
    if (scanf("%d%d%d", &n, &start, &goal) != 3) return 1;
    if (start == goal) { puts("0"); return 0; }
    for (int i = 0; i < n; i++) {
        int k;
        if (scanf("%d", &k) != 1) return 1;
        while (k--) {
            int stop;
            if (scanf("%d", &stop) != 1) return 1;
            serves[i][stop] = 1;
        }
        if (serves[i][start]) { dist[i] = 1; q[tail++] = i; }
    }
    while (head < tail) {
        int u = q[head++];
        if (serves[u][goal]) { printf("%d\n", dist[u]); return 0; }
        for (int v = 0; v < n; v++) {
            if (dist[v]) continue;
            for (int s = 0; s < 500; s++) {
                if (serves[u][s] && serves[v][s]) {
                    dist[v] = dist[u] + 1;
                    q[tail++] = v;
                    break;
                }
            }
        }
    }
    puts("-1");
    return 0;
}`,
    python:String.raw`import sys
from collections import deque

data = iter(map(int, sys.stdin.read().split()))
n, start, goal = next(data), next(data), next(data)
if start == goal:
    print(0)
    sys.exit()
lines = []
for _ in range(n):
    k = next(data)
    lines.append({next(data) for _ in range(k)})
q = deque(i for i in range(n) if start in lines[i])
dist = [0] * n
for i in q:
    dist[i] = 1
while q:
    u = q.popleft()
    if goal in lines[u]:
        print(dist[u])
        break
    for v in range(n):
        if not dist[v] and not lines[u].isdisjoint(lines[v]):
            dist[v] = dist[u] + 1
            q.append(v)
else:
    print(-1)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), start = in.nextInt(), goal = in.nextInt();
        if (start == goal) { System.out.println(0); return; }
        boolean[][] serves = new boolean[n][500];
        int[] dist = new int[n];
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            int k = in.nextInt();
            while (k-- > 0) serves[i][in.nextInt()] = true;
            if (serves[i][start]) { dist[i] = 1; q.add(i); }
        }
        while (!q.isEmpty()) {
            int u = q.remove();
            if (serves[u][goal]) { System.out.println(dist[u]); return; }
            for (int v = 0; v < n; v++) {
                if (dist[v] != 0) continue;
                for (int s = 0; s < 500; s++) {
                    if (serves[u][s] && serves[v][s]) {
                        dist[v] = dist[u] + 1;
                        q.add(v);
                        break;
                    }
                }
            }
        }
        System.out.println(-1);
    }
}`,
  },
}]);
