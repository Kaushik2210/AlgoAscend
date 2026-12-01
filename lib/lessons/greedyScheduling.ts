import { defineTopics } from "./define.ts";

export const greedyScheduling = defineTopics([
  {
    "id": "deadline-job-sequencing",
    "stage": 8,
    "title": "Job sequencing with deadlines",
    "objective": "Maximize reward from unit-time jobs and justify a greedy choice by exchange.",
    "prerequisites": "Sorting, arrays, and greedy exchange arguments.",
    "analogy": "Sort delivery jobs by reward. Put each one in its last available time slot so earlier deadlines still have room.",
    "explanation": "Sort jobs by decreasing reward. Put each accepted job in the latest free slot no later than its deadline. If a slot is available, an optimal schedule extending earlier choices can be rearranged to include this job there. If the candidate already appears earlier in that schedule, move it later and move the displaced job earlier. Otherwise replace the uncommitted job occupying the slot, whose reward cannot be higher. For longer jobs this reasoning fails because one job can consume several slots.",
    "invariant": "Previously selected jobs have fixed slots, and some optimal schedule agrees with those choices. A skipped job cannot fit into an extension because all slots up to its deadline are occupied by fixed jobs.",
    "pseudocode": "sort by descending reward\nfor each (deadline,reward):\n  find the latest free slot ≤ deadline\n  if found: reserve it and add reward\nprint total",
    "time": "O(n log(n+1)+n²) with a linear backward slot scan",
    "space": "O(n) for jobs and occupied slots",
    "trace": [
      [
        "Jobs (deadline,reward): (2,9),(1,8),(2,5)",
        "Inspect the reward-nine job first."
      ],
      [
        "Place reward 9 at slot 2",
        "Leave the earlier slot available for tighter deadlines."
      ],
      [
        "Place reward 8 at slot 1",
        "The reward-five job has no available slot."
      ],
      [
        "Earn 17",
        "Placing the first job at slot 1 instead would have blocked reward 8."
      ]
    ],
    "misconception": "Taking the earliest free slot can lose a job with an earlier deadline.",
    "debug": "Try a high-value job due at two and another high-value job due at one.",
    "fill": "Which slot should a selected job take among those that meet its deadline?",
    "edgeCases": [
      "Zero jobs gives reward zero.",
      "Clamp a deadline to n because n jobs need at most n slots.",
      "Ties can be processed in either order."
    ],
    "revision": "Why is the displaced uncommitted job safe to replace?",
    "further": "Use disjoint sets to find the latest free slot, then find a counterexample for jobs of different lengths.",
    "quiz": {
      "question": "A selected job is due at time 3 and slots 1 and 3 are free. Which slot should it take?",
      "answers": [
        "1",
        "3",
        "Either choice is always equally good"
      ],
      "correct": 1,
      "feedback": "Slot 3 meets its deadline and leaves slot 1 available for more urgent jobs."
    },
    "practice": {
      "title": "Schedule reward-bearing pickups",
      "description": "Choose unit-time pickups to maximize reward. A pickup earns its reward only if done by its deadline.",
      "format": "Read n, then n lines deadline reward. Print maximum reward.",
      "constraints": "0 ≤ n ≤ 300, 1 ≤ deadline ≤ 1000, 0 ≤ reward ≤ 10⁶.",
      "input": "3\n2 9\n1 8\n2 5\n",
      "output": "17\n",
      "hints": [
        "Order jobs by reward.",
        "Search backward from each deadline."
      ]
    },
    code: {
      c: `#include <stdio.h>
#include <stdlib.h>
typedef struct { int deadline, reward; } Job;
static int compare(const void *a, const void *b) {
    return ((const Job *)b)->reward - ((const Job *)a)->reward;
}
int main(void) {
    int n, total = 0, used[301] = {0};
    Job jobs[300];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d%d", &jobs[i].deadline, &jobs[i].reward);
    qsort(jobs, (size_t)n, sizeof(Job), compare);
    for (int i = 0; i < n; i++) {
        int slot = jobs[i].deadline < n ? jobs[i].deadline : n;
        while (slot > 0 && used[slot]) slot--;
        if (slot > 0) { used[slot] = 1; total += jobs[i].reward; }
    }
    printf("%d\\n", total);
    return 0;
}`,
      python: `n = int(input())
jobs = [tuple(map(int, input().split())) for _ in range(n)]
used = [False] * (n + 1)
total = 0
for deadline, reward in sorted(jobs, key=lambda job: -job[1]):
    slot = min(deadline, n)
    while slot > 0 and used[slot]:
        slot -= 1
    if slot > 0:
        used[slot] = True
        total += reward
print(total)`,
      java: `import java.util.Arrays;
import java.util.Scanner;
class Main {
    record Job(int deadline, int reward) {}
    public static void main(String[] args) {
        var input = new Scanner(System.in);
        int n = input.nextInt(), total = 0;
        Job[] jobs = new Job[n];
        for (int i = 0; i < n; i++) jobs[i] = new Job(input.nextInt(), input.nextInt());
        Arrays.sort(jobs, (a, b) -> Integer.compare(b.reward(), a.reward()));
        boolean[] used = new boolean[n + 1];
        for (Job job : jobs) {
            int slot = Math.min(job.deadline(), n);
            while (slot > 0 && used[slot]) slot--;
            if (slot > 0) { used[slot] = true; total += job.reward(); }
        }
        System.out.println(total);
    }
}`,
    },
  },
  {
    "id": "huffman-coding",
    "stage": 8,
    "title": "Huffman coding and optimal merges",
    "objective": "Build an optimal prefix code by repeatedly joining its two smallest weights.",
    "prerequisites": "Binary trees, priority queues, and weighted sums.",
    "analogy": "Merge the two lightest crates and put the merged weight back on the scale. Every crate inside a merged group gains one unit of depth.",
    "explanation": "In a binary prefix-code tree, each symbol is a leaf and its code length is its depth. In some optimal tree the two smallest frequencies can be deepest siblings, by swapping them with deepest leaves. Contract them to one leaf with their combined weight and solve the smaller problem. A min-priority queue repeats that operation. Summing each merge weight gives the weighted leaf-depth cost.",
    "invariant": "The queue contains weights of disjoint partial trees. A merge raises the depth of each leaf in both partial trees by one, adding exactly their combined weight to the cost.",
    "pseudocode": "put all weights into a min-priority queue\nwhile at least two weights remain:\n  remove the two smallest; add their sum to the cost\n  put that sum back\nprint accumulated cost",
    "time": "O(n log(n+1)) with a binary heap",
    "space": "O(n) for active weights",
    "trace": [
      [
        "Weights [2,3,7,9]",
        "Start with each symbol in a separate tree."
      ],
      [
        "Merge 2+3=5",
        "The queue now contains 5, 7, and 9. Cost is five."
      ],
      [
        "Merge 5+7=12",
        "Cost becomes seventeen. Two roots remain."
      ],
      [
        "Merge 9+12=21",
        "Total weighted code length is 38."
      ]
    ],
    "misconception": "Use the two smallest current weights, including merged groups. Looking only at original weights ignores newly formed candidates.",
    "debug": "Try [1,1,1,1]. The cost must be eight.",
    "fill": "What weight goes back into the queue after merging weights x and y?",
    "edgeCases": [
      "A single symbol has cost zero under the empty-codeword convention.",
      "Equal weights can be removed in either order.",
      "Use 64-bit arithmetic for the total."
    ],
    "revision": "Why can two minimum-frequency symbols be moved to deepest sibling positions?",
    "further": "Keep child pointers on each merge and generate actual prefix codes from the final tree.",
    "quiz": {
      "question": "After merging weights 2 and 3 in [2,3,7,9], what are the next weights to merge?",
      "answers": [
        "5 and 7",
        "7 and 9",
        "2 and 5"
      ],
      "correct": 0,
      "feedback": "The partial tree of weight five participates in later selections."
    },
    "practice": {
      "title": "Minimize the archive code length",
      "description": "Compute the minimum weighted length of a binary prefix code from symbol frequencies.",
      "format": "Read n, then n positive weights. Print the minimum total weighted depth.",
      "constraints": "1 ≤ n ≤ 400, 1 ≤ weight ≤ 10⁶. A lone symbol has depth zero.",
      "input": "4\n2 3 7 9\n",
      "output": "38\n",
      "hints": [
        "Return every combined weight to the priority queue.",
        "Each merge contributes its combined weight once."
      ]
    },
    code: {
      c: `#include <stdio.h>
static long long heap[401];
static int count;
static void push(long long weight) {
    int i = ++count;
    while (i > 1 && heap[i / 2] > weight) { heap[i] = heap[i / 2]; i /= 2; }
    heap[i] = weight;
}
static long long pop(void) {
    long long answer = heap[1], last = heap[count--];
    int i = 1;
    while (2 * i <= count) {
        int child = 2 * i;
        if (child < count && heap[child + 1] < heap[child]) child++;
        if (heap[child] >= last) break;
        heap[i] = heap[child]; i = child;
    }
    heap[i] = last;
    return answer;
}
int main(void) {
    int n;
    long long cost = 0;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        long long weight; scanf("%lld", &weight); push(weight);
    }
    while (count > 1) {
        long long combined = pop();
        combined += pop();
        cost += combined; push(combined);
    }
    printf("%lld\\n", cost);
    return 0;
}`,
      python: `from heapq import heapify, heappop, heappush
n = int(input())
heap = list(map(int, input().split()))
heapify(heap)
cost = 0
while len(heap) > 1:
    combined = heappop(heap) + heappop(heap)
    cost += combined
    heappush(heap, combined)
print(cost)`,
      java: `import java.util.PriorityQueue;
import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        var input = new Scanner(System.in);
        int n = input.nextInt();
        var queue = new PriorityQueue<Long>();
        for (int i = 0; i < n; i++) queue.add(input.nextLong());
        long total = 0;
        while (queue.size() > 1) {
            long combined = queue.remove() + queue.remove();
            total += combined; queue.add(combined);
        }
        System.out.println(total);
    }
}`,
    },
  }
]);
