import { defineTopics } from "./define.ts";

export const outrunTheFire = defineTopics([{
  id:"outrun-the-fire",stage:14,minutes:30,
  title:"Coding mock: Outrun the fire",
  objective:"Use multi-source BFS to turn a spreading hazard into arrival deadlines for a second search.",
  prerequisites:"Breadth-first search, queues and shortest distances on unweighted graphs.",
  analogy:"Think of a board game where towns close at different turns. Some roads stop the hazard but still let your token move.",
  explanation:"Seed a queue with every burning town at minute zero. Spread only on ordinary roads to find the first minute each town burns. Now start a second BFS from 0, allowing every road. Enter a town only if arrival is strictly earlier than its fire time. Unreachable fire times are infinite.",
  invariant:"Multi-source BFS processes hazards by earliest arrival. For the traveler, an earlier safe arrival dominates any later one at the same town because every deadline can only become harder to meet. Inductively, each traveler layer contains the earliest safe arrivals at that distance. The first visit to the goal is optimal.",
  pseudocode:"burn = BFS from all fires using only ordinary roads\nif burn[0] == 0: return −1\narrive[0] = 0, enqueue 0\nwhile queue has work:\n  pop u, set t = arrive[u] + 1\n  for every neighbor v on either kind of road:\n    if unseen and t < burn[v]: set arrive[v] = t and enqueue v",
  time:"O(n + m) for the two traversals of towns and roads",
  space:"O(n + m) for adjacency lists, deadlines and queues",
  trace:[
    ["Minute 0 · fire begins at 3","Road 1–4 is shielded, marked S. The traveler may cross it, but the fire cannot. Begin the fire search at town 3."],
    ["Fire times · 2, 1, 3, 0, 4","Fire moves through 1, then 0, then 2 and finally 4. Pin town 1 to see why the apparently short upper route fails."],
    ["Minute 1 · take 0 → 2","Switch to traveler times. Arriving at 1 in minute one ties the fire, so reject it. Town 2 burns at minute three, leaving time to move through it."],
    ["Minute 2 · reach 4","The traveler arrives at 4 in minute two, before its deadline of four. The route 0 → 2 → 4 uses the minimum possible two moves."],
  ],
  misconception:"Shielding blocks spread across a road. It cannot protect a traveler arriving at a town that is already burning.",
  debug:"Mark every fire source before processing the queue. Reject a burning start, and enforce strict inequality even at the exit.",
  fill:"Why can a later visit to a town never unlock a route that an earlier visit could not use?",
  edgeCases:["No sources gives ordinary BFS.","A burning start fails immediately.","Fire can enter the far end of a shielded road by a different route."],
  revision:"Move the fire from 3 to 2. Compare arrival times at 4 on both candidate routes.",
  further:"Replace unit times by positive road durations and use two priority queues to compute earliest arrivals.",
  quiz:{question:"You reach the goal in minute five, exactly when it burns. Does this route count?",answers:["Yes","No","Only on a shielded road"],correct:1,feedback:"Every town, including the goal, requires arrival strictly before its fire time."},
  practice:{
    title:"Outrun the fire",
    description:"Start at 0 at minute zero and reach n−1. A move takes one minute. Fire spreads simultaneously from all sources and persists. It crosses ordinary roads only. Travelers may use all roads but must arrive strictly before fire at every town, including start and goal.",
    format:"Read n m k, then k distinct source IDs, then m undirected roads u v shield. A 1 blocks fire and a 0 allows it. Print the fewest minutes, or −1 if impossible.",
    constraints:"2 ≤ n ≤ 500, 0 ≤ m ≤ 1000, 0 ≤ k ≤ n. Towns are 0 through n−1. Each road joins different towns.",
    input:"5 5 1\n3\n0 1 0\n1 3 0\n1 4 1\n0 2 0\n2 4 0\n",output:"2\n",
    hints:["First label every town with its deadline. Use a value larger than n when fire never arrives.","Discard unsafe moves before marking towns visited during the second BFS."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[500], to[2000], link[2000], shield[2000];
static int q[500], burn[500], arrive[500];
static void add(int u, int v, int s, int e) {
    to[e] = v;
    shield[e] = s;
    link[e] = head[u];
    head[u] = e;
}
static void bfs(int count, int *dist, int fire) {
    for (int i = 0; i < count; i++) {
        int u = q[i], t = dist[u]+1;
        for (int e = head[u]; e >= 0; e = link[e]) {
            int v = to[e];
            if (t >= dist[v]) continue;
            if (fire ? shield[e] : t >= burn[v]) continue;
            dist[v] = t;
            q[count++] = v;
        }
    }
}
int main(void) {
    int n, m, k;
    if (scanf("%d%d%d",&n,&m,&k) != 3) return 1;
    for (int i = 0; i < n; i++) {
        head[i] = -1;
        burn[i] = arrive[i] = n+1;
    }
    for (int i = 0; i < k; i++) {
        if (scanf("%d",&q[i]) != 1) return 1;
        burn[q[i]] = 0;
    }
    for (int i = 0; i < m; i++) {
        int a, b, s;
        if (scanf("%d%d%d",&a,&b,&s) != 3) return 1;
        add(a,b,s,2*i);
        add(b,a,s,2*i+1);
    }
    bfs(k,burn,1);
    if (burn[0] > 0) {
        q[0] = arrive[0] = 0;
        bfs(1,arrive,0);
    }
    printf("%d\n",arrive[n-1] > n ? -1 : arrive[n-1]);
    return 0;
}`,
    python:String.raw`import sys
from collections import deque

it = (int(x) for line in sys.stdin for x in line.split())
n, m, k = next(it), next(it), next(it)
sources = [next(it) for _ in range(k)]
adj = [[] for _ in range(n)]
for _ in range(m):
    a, b, s = next(it), next(it), next(it)
    adj[a].append((b,s))
    adj[b].append((a,s))

def bfs(starts, deadlines=None):
    dist = [n+1]*n
    q = deque(starts)
    for u in starts:
        dist[u] = 0
    while q:
        u = q.popleft()
        t = dist[u]+1
        for v, shield in adj[u]:
            if t >= dist[v]:
                continue
            if deadlines is None and shield:
                continue
            if deadlines is not None and t >= deadlines[v]:
                continue
            dist[v] = t
            q.append(v)
    return dist

burn = bfs(sources)
answer = bfs([0],burn)[-1] if burn[0] else n+1
print(answer if answer <= n else -1)`,
    java:String.raw`import java.util.*;

public class Main {
    static List<List<int[]>> adj = new ArrayList<>();
    static int[] bfs(int[] starts, int[] deadlines) {
        int n = adj.size();
        int[] d = new int[n];
        Arrays.fill(d,n+1);
        Queue<Integer> q = new ArrayDeque<>();
        for (int s : starts) { d[s] = 0; q.add(s); }
        while (!q.isEmpty()) {
            int u = q.remove(), t = d[u]+1;
            for (int[] e : adj.get(u)) {
                int v = e[0];
                if (t >= d[v]) continue;
                if (deadlines == null ? e[1] == 1 : t >= deadlines[v]) continue;
                d[v] = t;
                q.add(v);
            }
        }
        return d;
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] sources = new int[k];
        for (int i = 0; i < k; i++) sources[i] = in.nextInt();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        while (m-- > 0) {
            int a = in.nextInt(), b = in.nextInt(), s = in.nextInt();
            adj.get(a).add(new int[]{b,s});
            adj.get(b).add(new int[]{a,s});
        }
        int[] fire = bfs(sources,null);
        int time = fire[0] == 0 ? n+1 : bfs(new int[]{0},fire)[n-1];
        System.out.println(time > n ? -1 : time);
    }
}`,
  },
}]);
