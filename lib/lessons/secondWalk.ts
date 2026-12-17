import { defineTopics } from "./define.ts";

export const secondWalk = defineTopics([{
  id:"second-distinct-walk", stage:6, minutes:18,
  title:"The second distinct shortest walk",
  objective:"Adapt Dijkstra’s algorithm to find the next strictly larger travel cost, even when the shortest walk is tied.",
  prerequisites:"Directed graphs, min-heaps and Dijkstra’s algorithm.",
  analogy:"A fare board lists prices. Three trains at the same lowest fare still occupy just one price level.",
  explanation:"Queue pairs of cost and vertex, starting with (0, 0). Pop the cheapest pair. Ignore it if the vertex already accepted that cost or has two distinct costs. Otherwise record it and push every outgoing extension. The first arrival at the destination may need to leave again and return, so expand it too. Stop on the second distinct arrival there.",
  invariant:"Positive weights make heap removals nondecreasing. Equal-cost prefixes ending at the same vertex have identical suffix choices. A third distinct prefix can be discarded because appending the same suffix to two cheaper prefixes already produces two cheaper distinct walks. Thus both required prices survive.",
  pseudocode:"push (0, source)\nwhile the heap is nonempty:\n  pop (cost, u)\n  skip a duplicate or a third price at u\n  record cost at u\n  if target has two prices, return cost\n  push (cost + weight, v) for each edge u → v\nreturn -1",
  time:"O(n + m log(m + 2)) with at most two expansions per vertex",
  space:"O(n + m) for adjacency lists, accepted costs and queued extensions",
  trace:[
    ["Accept (0, 0) · queue [(1, 2), (2, 1)]","Read each pair as (cost, vertex). The cheaper first hop goes to 2."],
    ["Accept (1, 2) · queue [(2, 1), (2, 1), (6, 3)]","Via 2, a second route to 1 costs exactly 2. The direct extension to 3 costs 6."],
    ["Accept (2, 1) once · queue [(4, 3), (6, 3)]","The duplicate price at 1 would generate the same possible extensions. Expand only one copy."],
    ["Accept (4, 3) · first price 4","Both 0 → 1 → 3 and 0 → 2 → 1 → 3 cost 4. We still need a higher price."],
    ["Accept (6, 3) · answer 6","Take 0 → 2 → 3. The edge weights sum to 1 + 5, the next distinct total."],
  ],
  misconception:"Stopping on the second physical route can return the cheapest price again. A single visited bit can also erase a useful later arrival.",
  debug:"Try two equal parallel edges, then add one more edge with a higher price. Only the last change should produce a second cost.",
  fill:"Why is the first arrival at the destination still allowed to generate outgoing walks?",
  edgeCases:["A walk may revisit a vertex.", "If start equals target, the empty walk costs zero.", "An unreachable destination or a single distinct price gives -1."],
  revision:"Explain why two accepted costs per vertex suffice and why each edge can enter the heap at most twice.",
  further:"Generalize the acceptance limit to k and bound the number of queue entries.",
  quiz:{question:"Three walks cost 4, 4 and 6. What is the second distinct cost?",answers:["4","6","No second cost"],correct:1,feedback:"The first two walks share one price. The next higher price is 6."},
  practice:{
    title:"Find the next fare",
    description:"Find the second smallest distinct cost of a directed walk from vertex 0 to vertex n − 1. Vertices and edges may repeat, and a walk may pass through the destination before ending there. The empty walk costs zero.",
    format:"Read n and m, then m triples u v w for edges from u to v of cost w. Print the second distinct cost or -1 if fewer than two costs exist.",
    constraints:"1 ≤ n ≤ 100, 0 ≤ m ≤ 300, 0 ≤ u, v < n and 1 ≤ w ≤ 10⁶. Parallel edges and loops are allowed.",
    input:"4 5\n0 1 2\n0 2 1\n2 1 1\n1 3 2\n2 3 5\n",output:"6\n",
    hints:["A walk with the same cost at the same vertex offers the same future choices.","Accept up to two distinct prices per vertex in increasing order."],
  },
  code:{
    c:String.raw`#include <stdio.h>

typedef struct { int cost, vertex; } Entry;
static Entry heap[602];
static int size;

static void push(Entry item) {
    int i = ++size;
    while (i > 1 && heap[i / 2].cost > item.cost) {
        heap[i] = heap[i / 2];
        i /= 2;
    }
    heap[i] = item;
}

static Entry pop(void) {
    Entry first = heap[1], tail = heap[size--];
    int i = 1;
    while (2 * i <= size) {
        int j = 2 * i;
        if (j < size && heap[j + 1].cost < heap[j].cost) j++;
        if (heap[j].cost >= tail.cost) break;
        heap[i] = heap[j];
        i = j;
    }
    heap[i] = tail;
    return first;
}

int main(void) {
    int n, m, head[100], to[300], weight[300], next[300];
    int count[100] = {0}, last[100] = {0};
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int u;
        if (scanf("%d%d%d", &u, &to[i], &weight[i]) != 3) return 1;
        next[i] = head[u];
        head[u] = i;
    }
    Entry start = {0, 0};
    push(start);
    while (size) {
        Entry item = pop();
        int u = item.vertex;
        if (count[u] == 2 || (count[u] && item.cost == last[u])) continue;
        last[u] = item.cost;
        count[u]++;
        if (u == n - 1 && count[u] == 2) {
            printf("%d\n", item.cost);
            return 0;
        }
        for (int i = head[u]; i != -1; i = next[i]) {
            Entry via = {item.cost + weight[i], to[i]};
            push(via);
        }
    }
    puts("-1");
    return 0;
}`,
    python:String.raw`from heapq import heappop, heappush
import sys

data = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(data), next(data)
edges = [[] for _ in range(n)]
for _ in range(m):
    u, v, w = next(data), next(data), next(data)
    edges[u].append((v, w))

accepted = [[] for _ in range(n)]
heap = [(0, 0)]
while heap:
    cost, u = heappop(heap)
    if len(accepted[u]) == 2 or cost in accepted[u]:
        continue
    accepted[u].append(cost)
    if u == n - 1 and len(accepted[u]) == 2:
        print(cost)
        break
    for v, w in edges[u]:
        heappush(heap, (cost + w, v))
else:
    print(-1)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<int[]>> edges = new ArrayList<>();
        for (int i = 0; i < n; i++) edges.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt(), w = in.nextInt();
            edges.get(u).add(new int[]{v, w});
        }
        int[] count = new int[n], last = new int[n];
        PriorityQueue<int[]> heap = new PriorityQueue<>(Comparator.comparingInt(p -> p[0]));
        heap.add(new int[]{0, 0});
        while (!heap.isEmpty()) {
            int[] item = heap.remove();
            int cost = item[0], u = item[1];
            if (count[u] == 2 || (count[u] > 0 && last[u] == cost)) continue;
            last[u] = cost;
            count[u]++;
            if (u == n - 1 && count[u] == 2) {
                System.out.println(cost);
                return;
            }
            for (int[] edge : edges.get(u))
                heap.add(new int[]{cost + edge[1], edge[0]});
        }
        System.out.println(-1);
    }
}`,
  },
}]);
