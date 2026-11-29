import { defineTopics } from "./define.ts";

export const sortedIntersections = defineTopics([
  {
    "id": "two-pointer-intersection",
    "stage": 4,
    "title": "Two pointers on sorted sequences",
    "objective": "Match two sorted streams in one pass while preserving shared duplicates.",
    "prerequisites": "Sorted arrays, loops, and index bounds.",
    "analogy": "Compare the first unticked ID on two alphabetized lists. The smaller ID cannot match a later item on the other list.",
    "explanation": "Keep a pointer into each sorted array. If the left value is smaller, advance the left pointer. If the right value is smaller, advance the right pointer. Equal values produce one match, and both pointers advance. Because each occurrence is consumed once, repeated values appear in the output up to the smaller multiplicity.",
    "invariant": "All indices before the two pointers have either been paired with a matching occurrence or safely discarded. Each possible match still to be emitted lies within the two remaining suffixes.",
    "pseudocode": "i=j=0\nwhile both pointers are in bounds:\n  if A[i]<B[j]: advance i\n  else if B[j]<A[i]: advance j\n  else: output the value and advance both",
    "time": "O(n+m) for arrays of lengths n and m",
    "space": "O(n+m) for the stored inputs, with O(1) pointer state",
    "trace": [
      [
        "A=[1,2,2,7], B=[0,2,2,2,8]",
        "Start with 1 and 0. Advance B because zero cannot match any remaining A value."
      ],
      [
        "Compare 1 with 2",
        "Drop 1 from A. All remaining B values are at least 2."
      ],
      [
        "Match 2 twice",
        "Move both pointers once per match. The third 2 in B has no remaining 2 in A."
      ],
      [
        "Compare remaining 7 and 8",
        "Advance A. One stream ends, leaving intersection [2,2]."
      ]
    ],
    "misconception": "Deduplicating equal values before matching changes a multiset intersection into a set intersection.",
    "debug": "Try one stream with three copies of a key and another stream with one.",
    "fill": "Which pointers move after equal values are emitted?",
    "edgeCases": [
      "An empty stream produces an empty line.",
      "Matching negative values works in normal order.",
      "Stop as soon as either stream runs out."
    ],
    "revision": "Why can the smaller current value be discarded safely?",
    "further": "Use a similar sweep to merge sorted streams or compare prefix-sum lists.",
    "quiz": {
      "question": "A currently holds 4 and B holds 6. Which pointer moves?",
      "answers": [
        "A",
        "B",
        "Both"
      ],
      "correct": 0,
      "feedback": "The current and all later values in B are at least six. The four in A cannot match them."
    },
    "practice": {
      "title": "Match duplicate check-in IDs",
      "description": "Return the sorted multiset intersection of two sorted lists.",
      "format": "Read n m, then n sorted values and m sorted values. Print all matching values separated by spaces or an empty line if none.",
      "constraints": "0 ≤ n,m ≤ 400 and |value| ≤ 10⁶. Each sequence is nondecreasing.",
      "input": "4 5\n1 2 2 7\n0 2 2 2 8\n",
      "output": "2 2\n",
      "hints": [
        "Compare the two pointer values before moving.",
        "Advance both on an equal pair to use each occurrence once."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void) {
    int n, m, left[400], right[400], i = 0, j = 0, printed = 0;
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int k = 0; k < n; k++) scanf("%d", &left[k]);
    for (int k = 0; k < m; k++) scanf("%d", &right[k]);
    while (i < n && j < m) {
        if (left[i] < right[j]) i++;
        else if (right[j] < left[i]) j++;
        else {
            printf("%s%d", printed ? " " : "", left[i]);
            printed = 1; i++; j++;
        }
    }
    puts("");
    return 0;
}`,
      python: `import sys
n, m, *values = map(int, sys.stdin.read().split())
left, right = values[:n], values[n:]
i = j = 0
answer = []
while i < n and j < m:
    if left[i] < right[j]:
        i += 1
    elif right[j] < left[i]:
        j += 1
    else:
        answer.append(left[i])
        i += 1
        j += 1
print(*answer)`,
      java: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[] left = new int[n], right = new int[m];
        for (int k = 0; k < n; k++) left[k] = in.nextInt();
        for (int k = 0; k < m; k++) right[k] = in.nextInt();
        int i = 0, j = 0;
        var answer = new StringBuilder();
        while (i < n && j < m) {
            if (left[i] < right[j]) i++;
            else if (right[j] < left[i]) j++;
            else {
                if (answer.length() > 0) answer.append(' ');
                answer.append(left[i]);
                i++; j++;
            }
        }
        System.out.println(answer);
    }
}`,
    },
  }
]);
