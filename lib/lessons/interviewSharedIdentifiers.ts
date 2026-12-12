import { defineTopics } from "./define.ts";

export const interviewSharedIdentifiers = defineTopics([
  {
    "id": "merge-records-by-shared-identifiers",
    "stage": 14,
    "minutes": 30,
    "title": "Coding mock: merge records by shared identifiers",
    "objective": "Turn shared identifiers into transitive groups without comparing every pair of records.",
    "prerequisites": "Disjoint-set union and lookup tables.",
    "analogy": "Consolidate customer records when they share a verified identifier. A chain of shared identifiers links records even when the endpoints have no identifier in common.",
    "explanation": "Keep the first record seen for each identifier. When another record uses it, unite that record with the stored owner. A star of unions through the first owner connects every record bearing the identifier. Count the remaining components and keep their largest record count.",
    "invariant": "Each union connects records known to share an identifier. Once all records for an identifier have been processed, they share a root. Therefore DSU components are exactly the connected groups induced by all shared identifiers.",
    "pseudocode": "make one DSU set per record\nfor each record and each identifier on it:\n  if owner[id] exists: union(record, owner[id])\n  else: owner[id] = record\nreturn the component count and largest component size",
    "time": "O(n + U + t α(n)) for n records, U possible identifiers, and t occurrences",
    "space": "O(n + U) for DSU and the owner table, excluding input buffering",
    "trace": [
      [
        "Records [7], [7, 8], [8], [], [9]",
        "Start with five separate records."
      ],
      [
        "Identifier 7 joins records 1 and 2",
        "Remember the first owner of each identifier."
      ],
      [
        "Identifier 8 joins record 3 to record 2",
        "The group now contains three records, even though records 1 and 3 share no identifier."
      ],
      [
        "Return 3 groups, largest size 3",
        "Records 4 and 5 remain separate."
      ]
    ],
    "misconception": "Tracking only the last identifier on a record can miss a connection between otherwise separate groups.",
    "debug": "Use duplicate identifiers in the same record. Repeated unions must leave the group count unchanged.",
    "fill": "Why does keeping the first owner connect as much as comparing all pairs of records sharing an identifier?",
    "edgeCases": [
      "An empty record forms its own group.",
      "Repeated identifiers within a record are allowed.",
      "The largest group size counts records, not identifiers."
    ],
    "revision": "Explain transitive connectivity, then run through a record that merges two existing groups.",
    "further": "Use a hash map to store owners when identifiers are sparse strings.",
    "quiz": {
      "question": "How many groups remain in the trace?",
      "answers": [
        "2",
        "3",
        "4"
      ],
      "correct": 1,
      "feedback": "Records 1 through 3 form one group. Records 4 and 5 are singleton groups."
    },
    "practice": {
      "title": "Consolidate linked records",
      "description": "Merge any records that share an identifier, including indirect connections through other records. Return the final number of groups and the size of the largest group.",
      "format": "Read n. For each record, read its identifier count followed by that many IDs. Print the group count and largest group size.",
      "constraints": "1 ≤ n ≤ 20,000. IDs are in [1, 100,000], with at most 60,000 total occurrences. A record may have no IDs.",
      "input": "5\n1 7\n2 7 8\n1 8\n0\n1 9\n",
      "output": "3 3\n",
      "hints": [
        "Store one owner per identifier.",
        "Each new owner can be connected to the stored owner with one union.",
        "Decrement the component count only on a successful union."
      ]
    },
    "code": {
      "c": `#include <stdio.h>

static int parent[20001], size[20001], owner[100001];

static int root(int u) {
    while (parent[u] != u) {
        parent[u] = parent[parent[u]];
        u = parent[u];
    }
    return u;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int groups = n, largest = 1;
    for (int u = 1; u <= n; u++) {
        parent[u] = u;
        size[u] = 1;
    }
    for (int u = 1; u <= n; u++) {
        int count;
        scanf("%d", &count);
        while (count--) {
            int id;
            scanf("%d", &id);
            if (!owner[id]) owner[id] = u;
            int a = root(u), b = root(owner[id]);
            if (a == b) continue;
            if (size[a] < size[b]) {
                int temp = a;
                a = b;
                b = temp;
            }
            parent[b] = a;
            size[a] += size[b];
            groups--;
            if (size[a] > largest) largest = size[a];
        }
    }
    printf("%d %d\\n", groups, largest);
    return 0;
}`,
      "python": `import sys

it = iter(map(int, sys.stdin.buffer.read().split()))
n = next(it)
parent = list(range(n + 1))
size = [1] * (n + 1)
owner = [0] * 100001
groups, largest = n, 1

def root(u):
    while parent[u] != u:
        parent[u] = parent[parent[u]]
        u = parent[u]
    return u

for u in range(1, n + 1):
    for _ in range(next(it)):
        key = next(it)
        if not owner[key]:
            owner[key] = u
        a, b = root(u), root(owner[key])
        if a == b:
            continue
        if size[a] < size[b]:
            a, b = b, a
        parent[b] = a
        size[a] += size[b]
        groups -= 1
        largest = max(largest, size[a])
print(groups, largest)`,
      "java": `import java.io.BufferedInputStream;
import java.util.Scanner;

public class Main {
    static int root(int[] parent, int u) {
        while (parent[u] != u) {
            parent[u] = parent[parent[u]];
            u = parent[u];
        }
        return u;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        int n = in.nextInt(), groups = n, largest = 1;
        int[] parent = new int[n + 1], size = new int[n + 1], owner = new int[100001];
        for (int u = 1; u <= n; u++) {
            parent[u] = u;
            size[u] = 1;
        }
        for (int u = 1; u <= n; u++) {
            int count = in.nextInt();
            while (count-- > 0) {
                int id = in.nextInt();
                if (owner[id] == 0) owner[id] = u;
                int a = root(parent, u), b = root(parent, owner[id]);
                if (a == b) continue;
                if (size[a] < size[b]) {
                    int temp = a;
                    a = b;
                    b = temp;
                }
                parent[b] = a;
                size[a] += size[b];
                groups--;
                largest = Math.max(largest, size[a]);
            }
        }
        System.out.println(groups + " " + largest);
    }
}`
    }
  }
]);
