import { defineTopics } from "./define.ts";

export const timetableRoute = defineTopics([{
  id:"timetable-route",stage:14,minutes:30,
  title:"Coding mock: Last train connection",
  objective:"Find the earliest arrival on a periodic transit network and justify why one arrival time per station is enough.",
  prerequisites:"Dijkstra’s algorithm, adjacency lists and integer division.",
  analogy:"Arriving a minute early lets you wait on the platform. Arriving one minute late can cost a whole train interval.",
  explanation:"For an edge with period p and ride duration d, the earliest usable departure at time t is ceil(t / p) × p. Relax the destination using that departure plus d. An earlier arrival can always wait and board the same service as a later one. This preserves Dijkstra’s finalization rule even though the wait depends on t.",
  invariant:"Whenever the unsettled station with the least arrival time is selected, no later arrival at any unsettled station can improve it. Every ride takes positive time and waiting is allowed. Departures at the exact arrival minute are legal.",
  pseudocode:"arrival[0] = 0, all others = ∞\nrepeat up to n times:\n  choose earliest unsettled u\n  stop if none is reachable\n  settle u\n  for (v, period, ride) leaving u:\n    depart = ceil(arrival[u] / period) × period\n    arrival[v] = min(arrival[v], depart + ride)",
  time:"O(n² + m) with a linear scan to select each station and one scan of each outgoing list",
  space:"O(n + m) for the timetable and station labels",
  trace:[
    ["Time 0 · station 0","Edge labels give departure periods in minutes. Both first trains leave now. Riding to 1 takes 3 minutes and riding to 2 takes 4."],
    ["Time 3 · station 1","The next train from 1 runs every 5 minutes. The ride to 3 takes 2 minutes. Wait until minute 5, so the first candidate for station 3 is 7."],
    ["Time 4 · station 2","The train from 2 runs every 4 minutes and takes 1 minute. We reach the platform exactly as it leaves. Replace 7 with 5."],
    ["Time 5 · station 3","Station 3 now has the smallest unsettled time. The route 0 → 2 → 3 arrives two minutes ahead of the alternative."],
  ],
  misconception:"Always adding p − t mod p forces a full period of waiting when t is already a departure time.",
  debug:"Check arrivals at minutes 3, 4 and 5 for a period of 4. Their departures should be 4, 4 and 8.",
  fill:"What integer division expression rounds a nonnegative time up to a multiple of p?",
  edgeCases:["If the start is the destination the answer is 0.","A transfer can take zero waiting time.","Some stations may never be reached."],
  revision:"Give a one-sentence proof that arriving earlier never hurts when passengers can wait.",
  further:"Replace the station scan with a heap and ignore stale arrival entries for larger networks.",
  quiz:{question:"A connection departs every 6 minutes. You arrive at minute 12 and ride for 3 minutes. When do you arrive?",answers:["15","18","21"],correct:0,feedback:"The train at minute 12 is available immediately. Only the ride time is added."},
  practice:{
    title:"Catch the earliest connection",
    description:"Start at station 0 at minute 0. Each directed train from u to v leaves at times 0, p, 2p and so on and takes d minutes. You may wait or board at the exact minute you arrive. Find the earliest possible arrival at station n−1.",
    format:"Read n m followed by m lines of u v p d. Print the earliest arrival minute or −1 if unreachable.",
    constraints:"1 ≤ n ≤ 100, 0 ≤ m ≤ 300, 0 ≤ u,v < n and 1 ≤ p,d ≤ 10000. All inputs are integers.",
    input:"4 4\n0 1 1 3\n1 3 5 2\n0 2 1 4\n2 3 4 1\n",output:"5\n",
    hints:["At time t, find the first multiple of p at least t.","Settle the earliest reachable station and relax its trains including any wait."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000000
typedef struct { int to, period, ride, next; } Train;
int main(void) {
    int n, m, head[100], arrival[100], done[100] = {0};
    Train trains[300];
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; ++i) {
        head[i] = -1;
        arrival[i] = INF;
    }
    for (int i = 0; i < m; ++i) {
        int u;
        Train *e = &trains[i];
        if (scanf("%d%d%d%d", &u, &e->to, &e->period, &e->ride) != 4) return 1;
        e->next = head[u];
        head[u] = i;
    }
    arrival[0] = 0;
    for (int round = 0; round < n; ++round) {
        int u = -1;
        for (int v = 0; v < n; ++v)
            if (!done[v] && (u < 0 || arrival[v] < arrival[u])) u = v;
        if (u < 0 || arrival[u] == INF) break;
        done[u] = 1;
        for (int i = head[u]; i >= 0; i = trains[i].next) {
            Train e = trains[i];
            int depart = (arrival[u] + e.period - 1) / e.period * e.period;
            if (depart + e.ride < arrival[e.to]) arrival[e.to] = depart + e.ride;
        }
    }
    printf("%d\n", arrival[n - 1] == INF ? -1 : arrival[n - 1]);
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
trains = [[] for _ in range(n)]
for _ in range(m):
    u, v, p, ride = (next(data) for _ in range(4))
    trains[u].append((v, p, ride))
arrival = [float('inf')] * n
arrival[0] = 0
done = set()
for _ in range(n):
    u = min((v for v in range(n) if v not in done), key=arrival.__getitem__)
    if arrival[u] == float('inf'):
        break
    done.add(u)
    for v, p, ride in trains[u]:
        depart = (arrival[u] + p - 1) // p * p
        arrival[v] = min(arrival[v], depart + ride)
print(-1 if arrival[-1] == float('inf') else arrival[-1])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<int[]>> trains = new ArrayList<>();
        for (int i = 0; i < n; i++) trains.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int u = in.nextInt();
            trains.get(u).add(new int[]{in.nextInt(), in.nextInt(), in.nextInt()});
        }
        int[] arrival = new int[n];
        Arrays.fill(arrival, Integer.MAX_VALUE);
        arrival[0] = 0;
        boolean[] done = new boolean[n];
        for (int round = 0; round < n; round++) {
            int u = -1;
            for (int v = 0; v < n; v++)
                if (!done[v] && (u < 0 || arrival[v] < arrival[u])) u = v;
            if (u < 0 || arrival[u] == Integer.MAX_VALUE) break;
            done[u] = true;
            for (int[] e : trains.get(u)) {
                int p = e[1], depart = (arrival[u] + p - 1) / p * p;
                arrival[e[0]] = Math.min(arrival[e[0]], depart + e[2]);
            }
        }
        System.out.println(arrival[n - 1] == Integer.MAX_VALUE ? -1 : arrival[n - 1]);
    }
}`,
  },
}]);
