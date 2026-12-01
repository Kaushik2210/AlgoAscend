import { defineTopics } from "./define.ts";

export const interactiveQueries = defineTopics([
  {
    "id": "interactive-search-protocol",
    "stage": 13,
    "title": "Interactive search protocols",
    "objective": "Design a query strategy, derive its query budget, and test the transcript against a local simulator.",
    "prerequisites": "Binary search, standard input and output, and invariants.",
    "analogy": "Ask whether a hidden locker number is smaller or larger than your guess. Use each answer to discard half the candidates.",
    "explanation": "An interactive program must send a query and flush output before waiting for its reply. The protocol specifies the reply vocabulary, query budget, and final answer. Maintain an inclusive candidate interval and ask its lower midpoint. A smaller or larger reply removes that midpoint and the impossible half. In this exercise the comparison runs locally and the output is a transcript, which lets a conventional batch judge check the decision sequence.",
    "invariant": "Before each query, the hidden value is inside [left,right]. Each nonterminal reply excludes the midpoint and keeps every possible value consistent with the reply.",
    "pseudocode": "left=1; right=N\nwhile left≤right:\n  guess = left + floor((right−left)/2)\n  send query and read reply (simulate in this exercise)\n  FOUND: stop\n  SMALLER: right=guess−1\n  LARGER: left=guess+1",
    "time": "O(log(N+1)) queries and time",
    "space": "O(log(N+1)) for a buffered transcript, or O(1) streaming",
    "trace": [
      [
        "N=9, hidden value 7",
        "The initial candidate interval is [1,9]."
      ],
      [
        "Query 5 → LARGER",
        "Only [6,9] remains."
      ],
      [
        "Query 7 → FOUND",
        "The lower midpoint of [6,9] is seven."
      ],
      [
        "Transcript 5 7",
        "A real interactive protocol would flush each query before receiving its reply."
      ]
    ],
    "misconception": "Printing a line does not always flush a buffered stream. A real interactive judge can wait indefinitely for the query.",
    "debug": "Try the smallest and largest possible secrets and a single-element range.",
    "fill": "What is the next left endpoint after a LARGER response?",
    "edgeCases": [
      "For N=1 the sole query is 1.",
      "Boundary values still terminate.",
      "Use an overflow-safe midpoint formula in fixed-width languages."
    ],
    "revision": "Why does the inclusive interval get strictly smaller after a nonterminal reply?",
    "further": "Write a local process harness that reads one query at a time and rejects excess queries.",
    "quiz": {
      "question": "What must happen before waiting on an interactive judge's reply?",
      "answers": [
        "Flush the query output",
        "Read the final answer",
        "Print every future guess"
      ],
      "correct": 0,
      "feedback": "Flushing makes the current query available to the counterpart before either process waits for input."
    },
    "practice": {
      "title": "Verify a hidden-locker transcript",
      "description": "Simulate lower-midpoint interactive binary search for a known test secret and print every query including the successful one.",
      "format": "Read N and secret. Print the queried values in order, separated by spaces.",
      "constraints": "1 ≤ secret ≤ N ≤ 10⁶.",
      "input": "9 7\n",
      "output": "5 7\n",
      "hints": [
        "Use the stated lower midpoint.",
        "Update the interval exactly as if the simulated comparison were an external reply."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void){
    int n,secret,left=1,printed=0;
    if(scanf("%d%d",&n,&secret)!=2) return 0;
    int right=n;
    while(left<=right){
        int guess=left+(right-left)/2;
        printf("%s%d",printed?" ":"",guess);
        printed=1;
        if(guess==secret) break;
        if(guess<secret) left=guess+1;
        else right=guess-1;
    }
    puts("");
    return 0;
}`,
      python: `right, secret = map(int, input().split())
left, queries = 1, []
while left <= right:
    guess = left + (right - left) // 2
    queries.append(guess)
    if guess == secret:
        break
    if guess < secret:
        left = guess + 1
    else:
        right = guess - 1
print(*queries)`,
      java: `import java.util.Scanner;
import java.util.StringJoiner;
class Main {
    public static void main(String[] args){
        var in=new Scanner(System.in);
        int right=in.nextInt(),secret=in.nextInt(),left=1;
        var output=new StringJoiner(" ");
        while(left<=right){
            int guess=left+(right-left)/2;
            output.add(Integer.toString(guess));
            if(guess==secret) break;
            if(guess<secret) left=guess+1;
            else right=guess-1;
        }
        System.out.println(output);
    }
}`,
    },
  }
]);
