import { defineTopics } from "./define.ts";

export const contestConstruction = defineTopics([
  {
    "id": "constructive-adjacent-permutation",
    "stage": 13,
    "title": "Constructive algorithms and impossibility proofs",
    "objective": "Design a valid permutation directly and prove that the excluded sizes are impossible.",
    "prerequisites": "Permutations, parity, and proof by cases.",
    "analogy": "Arrange numbered lockers by putting the even numbers first, then the odd numbers. Each run skips every other number.",
    "explanation": "To avoid adjacent values differing by one, output all even values in increasing order and then all odd values in increasing order. Each run has adjacent differences of two. For n≥4, the final even value is at least four and meets odd value one, so the joining difference is at least three. For n=2 every arrangement joins consecutive values. For n=3 value two must touch either one or three. The n=1 case has no pair to check.",
    "invariant": "Each emitted value is unique and belongs to exactly one parity class. All consecutive pairs within a class differ by two. Only the one boundary pair needs separate verification.",
    "pseudocode": "if n is 2 or 3: print NONE\notherwise print all evens ascending, then all odds ascending",
    "time": "O(n) to generate the witness",
    "space": "O(n) for buffered output, O(1) if streamed",
    "trace": [
      [
        "n=5",
        "The even run is [2,4]."
      ],
      [
        "Append odds [1,3,5]",
        "Within each run each adjacent difference is two."
      ],
      [
        "Check the boundary from 4 to 1",
        "Its difference is three, so it is legal."
      ],
      [
        "Return [2,4,1,3,5]",
        "All numbers occur once. No search or backtracking is needed."
      ]
    ],
    "misconception": "Showing a construction for large inputs does not settle the small boundary cases. Test and prove them separately.",
    "debug": "Run n=1, n=2, n=3 and n=4 before testing larger cases.",
    "fill": "What pair is checked at the boundary between parity groups?",
    "edgeCases": [
      "n=1 prints 1.",
      "n=2 and n=3 print NONE.",
      "For n≥4 the parity boundary has difference at least three."
    ],
    "revision": "Why must 2 touch a forbidden neighbor in any permutation of length three?",
    "further": "Change the forbidden difference to two and investigate which sizes admit a construction.",
    "quiz": {
      "question": "Which pair needs a separate check after arranging by parity?",
      "answers": [
        "The last even and first odd",
        "The first two evens",
        "The last two odds"
      ],
      "correct": 0,
      "feedback": "All pairs within a parity run already differ by two."
    },
    "practice": {
      "title": "Build a separated locker ordering",
      "description": "Print the even-then-odd permutation of 1 through n if it avoids neighboring values differing by one. Otherwise print NONE.",
      "format": "Read n. Print the specified permutation with spaces, or NONE for impossible inputs.",
      "constraints": "1 ≤ n ≤ 500.",
      "input": "5\n",
      "output": "2 4 1 3 5\n",
      "hints": [
        "Prove the parity runs separately.",
        "Check small n before constructing."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void){
    int n,printed=0;
    if(scanf("%d",&n)!=1) return 0;
    if(n==2 || n==3){puts("NONE");return 0;}
    for(int start=2;start>=1;start--) for(int i=start;i<=n;i+=2){
        printf("%s%d",printed?" ":"",i);printed=1;
    }
    puts("");
    return 0;
}`,
      python: `n = int(input())
if n in (2, 3):
    print("NONE")
else:
    print(*range(2,n+1,2), *range(1,n+1,2))`,
      java: `import java.util.Scanner;
import java.util.StringJoiner;
class Main {
    public static void main(String[] args){
        int n=new Scanner(System.in).nextInt();
        if(n==2 || n==3){System.out.println("NONE");return;}
        var answer=new StringJoiner(" ");
        for(int start=2;start>=1;start--) for(int i=start;i<=n;i+=2) answer.add(Integer.toString(i));
        System.out.println(answer);
    }
}`,
    },
  }
]);
