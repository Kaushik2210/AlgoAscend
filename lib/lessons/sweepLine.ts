import { defineTopics } from "./define.ts";

export const sweepLine = defineTopics([
  {
    "id": "sweep-line-overlap",
    "stage": 13,
    "title": "Sweep line and interval events",
    "objective": "Find peak concurrency by turning intervals into sorted events.",
    "prerequisites": "Sorting and half-open intervals.",
    "analogy": "At each timestamp update a room's attendance count for everyone who leaves or enters.",
    "explanation": "A half-open interval [start,end) contributes +1 at start and −1 at end. Sort events and process departures before arrivals at the same time. The count between consecutive coordinates is constant. Batch events at equal coordinates or apply the tie order before updating the maximum.",
    "invariant": "After processing all events at t, the active count equals the number of intervals containing t. Departures before arrivals cannot introduce an artificial intermediate maximum.",
    "pseudocode": "create (start,+1) and (end,−1) per interval\nsort by time, then by delta ascending\nfor each event:\n  active += delta\n  best = max(best,active)\nprint best",
    "time": "O(n log(n+1)) for sorting 2n events",
    "space": "O(n) for the event list",
    "trace": [
      [
        "Intervals [1,3), [2,4), [3,5)",
        "Each interval contributes one arrival and one departure."
      ],
      [
        "Times 1 and 2",
        "The active count rises to two."
      ],
      [
        "At time 3, leave then enter",
        "The count briefly falls to one, then returns to two. The first and third intervals never overlap."
      ],
      [
        "Peak remains 2",
        "No time has all three intervals active."
      ]
    ],
    "misconception": "At a shared endpoint, counting arrivals first would report false overlap for half-open intervals.",
    "debug": "Test [0,1) and [1,2). Peak occupancy is one.",
    "fill": "Which event sign goes first at a tie for half-open intervals?",
    "edgeCases": [
      "No intervals gives zero.",
      "Equal intervals contribute independently.",
      "Negative coordinates are valid."
    ],
    "revision": "How does the tie rule change if both endpoints are inclusive?",
    "further": "Accumulate lengths between event coordinates to compute total occupied duration.",
    "quiz": {
      "question": "Do [1,3) and [3,5) overlap at time 3?",
      "answers": [
        "Yes",
        "No",
        "Only if processed in input order"
      ],
      "correct": 1,
      "feedback": "The first interval excludes its end. Only the second contains three."
    },
    "practice": {
      "title": "Find the busiest reservation time",
      "description": "Find the maximum number of simultaneous reservations.",
      "format": "Read n and n pairs start end. Each reservation is active on [start,end). Print the maximum.",
      "constraints": "0 ≤ n ≤ 400, −10⁶ ≤ start < end ≤ 10⁶.",
      "input": "3\n1 3\n2 4\n3 5\n",
      "output": "2\n",
      "hints": [
        "Give each interval two events.",
        "Order −1 before +1 when times are equal."
      ]
    },
    code: {
      c: `#include <stdio.h>
#include <stdlib.h>
typedef struct { int time, delta; } Event;
static int compare(const void *a, const void *b) {
    const Event *p = a, *q = b;
    return p->time != q->time ? p->time - q->time : p->delta - q->delta;
}
int main(void) {
    int n, active = 0, best = 0;
    Event events[800];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d%d", &events[2*i].time, &events[2*i+1].time);
        events[2*i].delta = 1; events[2*i+1].delta = -1;
    }
    qsort(events, (size_t)(2*n), sizeof(Event), compare);
    for (int i = 0; i < 2*n; i++) {
        active += events[i].delta;
        if (active > best) best = active;
    }
    printf("%d\\n", best);
    return 0;
}`,
      python: `events = []
for _ in range(int(input())):
    start, end = map(int, input().split())
    events += [(start, 1), (end, -1)]
active = best = 0
for _, delta in sorted(events):
    active += delta
    best = max(best, active)
print(best)`,
      java: `import java.util.*;
class Main {
    record Event(int time, int delta) {}
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt(), active = 0, best = 0;
        Event[] events = new Event[2*n];
        for (int i = 0; i < n; i++) {
            events[2*i] = new Event(in.nextInt(), 1);
            events[2*i+1] = new Event(in.nextInt(), -1);
        }
        Arrays.sort(events, Comparator.comparingInt(Event::time).thenComparingInt(Event::delta));
        for (Event event : events) {
            active += event.delta(); best = Math.max(best, active);
        }
        System.out.println(best);
    }
}`,
    },
  }
]);
