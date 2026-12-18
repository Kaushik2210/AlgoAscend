import { defineTopics } from "./define.ts";

export const keyDoorRoute = defineTopics([{
  id:"keys-and-doors",stage:14,minutes:30,
  title:"Coding mock: Keys and doors",
  objective:"Model a shortest route that can revisit a room after collecting a reusable key.",
  prerequisites:"Breadth-first search, queues and graph states.",
  analogy:"The same hallway offers different choices before and after you pick up a key. Returning to it with the key can be the only route out.",
  explanation:"Explore pairs of room and key ownership. Start with the key if room 0 contains it. When crossing a corridor, check its lock before entering the next room. On arrival collect the key if it is there. Enqueue each pair once. In the code, state u is room u without the key and state n + u is the same room with it.",
  invariant:"Two visits to the same room with identical key ownership have exactly the same onward options. All legal transitions cost one step, so BFS reaches each pair at its minimum distance. The first exit state removed from the queue is optimal.",
  pseudocode:"queue the initial room and its key flag\nwhile queue is not empty:\n  pop (room, hasKey)\n  if at exit: return distance\n  for each corridor:\n    skip if locked and no key\n    nextKey = hasKey or destination holds key\n    enqueue unseen (destination, nextKey) at distance + 1\nreturn −1",
  time:"O(n + m) because each room and corridor is explored in at most two key states",
  space:"O(n + m) for the graph and at most 2n queued states",
  trace:[
    ["Start · (0, no key)","Find room 3. The only key is in room 2. The corridor marked K requires the key. Dots mean a state has not been reached."],
    ["Step 1 · (1, no key)","Room 1 is next to the exit, but its door is locked. Room 0 has already been visited without a key. Continue to 2."],
    ["Step 2 · (2, key)","Pick up the key immediately. Switch the diagram to distances with the key. Visits without it are still recorded separately."],
    ["Step 3 · (1, key)","Return to room 1. Its earlier distance of 1 belongs to the other state. Now the door to 3 can open."],
    ["Step 4 · (3, key)","Cross the locked corridor. The shortest route is 0 → 1 → 2 → 1 → 3. A single visited flag per room would have blocked the return visit."],
  ],
  misconception:"Marking a room permanently visited on the first encounter can hide a later visit with more options.",
  debug:"Put the key in the starting room and lock the only corridor. It must be open on the first move.",
  fill:"When do you check the door lock, and when do you collect a key from the destination?",
  edgeCases:["Starting at the exit needs no moves.","There may be an unlocked route that skips the key entirely.","A key behind its own locked door cannot be collected from outside."],
  revision:"Explain the two different states at room 1 in the example and list their legal exits.",
  further:"Replace the flag with a bit mask for several keys and derive the new state count.",
  quiz:{question:"With one reusable key and n rooms, how many distinct states can the queue ever receive?",answers:["At most n","At most 2n","At most n squared for every n"],correct:1,feedback:"Each room has two possible key flags. Marking pairs on discovery bounds all enqueues by 2n."},
  practice:{
    title:"Escape through locked corridors",
    description:"Start in room 0 and reach room n−1 in the fewest corridor crossings. Each undirected corridor is open or locked. Picking up the key in room k is automatic, including at the start. It opens every locked corridor and stays with you. You may revisit rooms.",
    format:"Read n m k followed by m triples u v locked. A 1 means locked and a 0 means open. Print the minimum crossings or −1 if the exit is unreachable.",
    constraints:"1 ≤ n ≤ 200, 0 ≤ m ≤ 500 and 0 ≤ u,v,k < n.",
    input:"4 3 2\n0 1 0\n1 2 0\n1 3 1\n",output:"4\n",
    hints:["Record visits separately before and after key pickup.","Encode the two visits to room u as u and n + u. Never mark the second one when visiting the first."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[200], to[1000], lock[1000], nextEdge[1000], edges;
static void add(int u, int v, int restricted) {
    to[edges] = v;
    lock[edges] = restricted;
    nextEdge[edges] = head[u];
    head[u] = edges++;
}
int main(void) {
    int n, m, key, q[400], dist[400], front = 0, back = 0;
    if (scanf("%d%d%d", &n, &m, &key) != 3) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int u, v, restricted;
        if (scanf("%d%d%d", &u, &v, &restricted) != 3) return 1;
        add(u, v, restricted);
        add(v, u, restricted);
    }
    for (int i = 0; i < 2*n; i++) dist[i] = -1;
    int start = key == 0 ? n : 0;
    dist[start] = 0;
    q[back++] = start;
    while (front < back) {
        int s = q[front++], u = s % n, held = s >= n;
        if (u == n-1) { printf("%d\n", dist[s]); return 0; }
        for (int e = head[u]; e != -1; e = nextEdge[e]) {
            if (lock[e] && !held) continue;
            int v = to[e], t = v + ((held || v == key) ? n : 0);
            if (dist[t] >= 0) continue;
            dist[t] = dist[s] + 1;
            q[back++] = t;
        }
    }
    puts("-1");
    return 0;
}`,
    python:String.raw`import sys
from collections import deque

data = iter(map(int, sys.stdin.read().split()))
n, m, key = next(data), next(data), next(data)
graph = [[] for _ in range(n)]
for _ in range(m):
    u, v, locked = next(data), next(data), next(data)
    graph[u].append((v, locked))
    graph[v].append((u, locked))
start = n if key == 0 else 0
dist = [-1] * (2 * n)
dist[start] = 0
q = deque([start])
while q:
    s = q.popleft()
    u, held = s % n, s >= n
    if u == n - 1:
        print(dist[s])
        break
    for v, locked in graph[u]:
        if locked and not held:
            continue
        t = v + (n if held or v == key else 0)
        if dist[t] == -1:
            dist[t] = dist[s] + 1
            q.append(t)
else:
    print(-1)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), key = in.nextInt();
        List<List<int[]>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt(), lock = in.nextInt();
            graph.get(u).add(new int[]{v, lock});
            graph.get(v).add(new int[]{u, lock});
        }
        int[] dist = new int[2*n];
        Arrays.fill(dist, -1);
        int start = key == 0 ? n : 0;
        dist[start] = 0;
        Queue<Integer> q = new ArrayDeque<>();
        q.add(start);
        while (!q.isEmpty()) {
            int s = q.remove(), u = s % n;
            boolean held = s >= n;
            if (u == n-1) { System.out.println(dist[s]); return; }
            for (int[] e : graph.get(u)) {
                if (e[1] == 1 && !held) continue;
                int v = e[0], t = v + ((held || v == key) ? n : 0);
                if (dist[t] < 0) {
                    dist[t] = dist[s] + 1;
                    q.add(t);
                }
            }
        }
        System.out.println(-1);
    }
}`,
  },
}]);
