import { defineTopics } from "./define.ts";

export const circularLists = defineTopics([
  {
    "id": "circular-doubly-linked-list",
    "stage": 3,
    "title": "Doubly linked lists and circular sentinels",
    "objective": "Maintain both links when inserting and removing entries in a circular list.",
    "prerequisites": "Singly linked lists, arrays and deque operations.",
    "analogy": "Place a permanent marker in a loop of train cars. The cars immediately after and before that marker are the front and back.",
    "explanation": "Each node stores its predecessor and successor. A sentinel points back to itself when the list is empty. To insert a node between neighbors L and R, connect both links from the new node and redirect both neighbors. To remove it, connect its former neighbors directly. A sentinel lets the same procedure handle empty, singleton, and longer lists.",
    "invariant": "For every node reachable from the sentinel, the successor’s predecessor and the predecessor’s successor both point back to that node. The sentinel remains in the cycle throughout.",
    "pseudocode": "initialize next[sentinel]=prev[sentinel]=sentinel\ninsert between L,R: set prev[node]=L, next[node]=R, next[L]=node, prev[R]=node\nremove node: set next[prev[node]]=next[node] and prev[next[node]]=prev[node]",
    "time": "O(1) for each end operation",
    "space": "O(q) for the node pool over q operations",
    "trace": [
      [
        "Sentinel S links to S in both directions",
        "The list is empty."
      ],
      [
        "Append 7, then prepend 2",
        "Following next yields S→2→7→S. Following prev reverses the cycle."
      ],
      [
        "Pop the back",
        "Reconnect node 2 to S, returning 7."
      ],
      [
        "Pop the front",
        "Return 2 and restore the two sentinel self-links."
      ]
    ],
    "misconception": "Updating only next makes forward traversal look correct while leaving backward traversal broken.",
    "debug": "Alternate front and back operations until the list becomes empty, then insert again.",
    "fill": "Which two neighbors must have links rewritten when removing a node?",
    "edgeCases": [
      "The sentinel is never removed.",
      "Popping an empty list prints EMPTY.",
      "Equal values can belong to different nodes."
    ],
    "revision": "Why does a sentinel remove the need for separate singleton removal logic?",
    "further": "Store node indices by key to remove arbitrary entries in O(1), as in an LRU cache.",
    "quiz": {
      "question": "In the empty circular list, where does the sentinel’s predecessor point?",
      "answers": [
        "To the sentinel",
        "To the last removed node",
        "To an invalid address"
      ],
      "correct": 0,
      "feedback": "Both links return to the sentinel when no data nodes exist."
    },
    "practice": {
      "title": "Operate a circular loading line",
      "description": "Maintain a deque using a circular doubly linked list and report removed values.",
      "format": "Read q. Operation F value adds to the front, B value adds to the back, L removes the front, and R removes the back. Print the removed value or EMPTY for each removal.",
      "constraints": "0 ≤ q ≤ 400 and |value| ≤ 10⁶.",
      "input": "6\nB 7\nF 2\nR\nL\nL\nF 9\n",
      "output": "7\n2\nEMPTY\n",
      "hints": [
        "Give node zero to the sentinel.",
        "For an insertion, set both links on the new node before changing the neighbors."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void) {
    int q, used = 0, next[401]={0}, prev[401]={0}, value[401];
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        char op; scanf(" %c", &op);
        if (op == 'F' || op == 'B') {
            int node = ++used, left = op == 'F' ? 0 : prev[0], right = next[left];
            scanf("%d", &value[node]);
            prev[node] = left; next[node] = right;
            next[left] = node; prev[right] = node;
        } else {
            int node = op == 'L' ? next[0] : prev[0];
            if (!node) { puts("EMPTY"); continue; }
            next[prev[node]] = next[node]; prev[next[node]] = prev[node];
            printf("%d\\n", value[node]);
        }
    }
    return 0;
}`,
      python: `q = int(input())
previous, following, values = [0]*(q+1), [0]*(q+1), [0]*(q+1)
used = 0
for _ in range(q):
    op, *argument = input().split()
    if op in ("F", "B"):
        used += 1
        left = 0 if op == "F" else previous[0]
        right = following[left]
        values[used] = int(argument[0])
        previous[used], following[used] = left, right
        following[left], previous[right] = used, used
    else:
        node = following[0] if op == "L" else previous[0]
        if node:
            following[previous[node]], previous[following[node]] = following[node], previous[node]
            print(values[node])
        else:
            print("EMPTY")`,
      java: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int q = in.nextInt(), used = 0;
        int[] next = new int[q+1], prev = new int[q+1], values = new int[q+1];
        for (int i=0; i<q; i++) {
            char op = in.next().charAt(0);
            if (op == 'F' || op == 'B') {
                int node = ++used, left = op == 'F' ? 0 : prev[0], right = next[left];
                values[node] = in.nextInt();
                prev[node] = left; next[node] = right;
                next[left] = node; prev[right] = node;
            } else {
                int node = op == 'L' ? next[0] : prev[0];
                if (node == 0) { System.out.println("EMPTY"); continue; }
                next[prev[node]] = next[node]; prev[next[node]] = prev[node];
                System.out.println(values[node]);
            }
        }
    }
}`,
    },
  }
]);
