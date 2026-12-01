import { defineTopics } from "./define.ts";

export const stringsAndSets = defineTopics([
  {
    "id": "chained-string-sets",
    "stage": 3,
    "title": "Strings, sets, and chained hash tables",
    "objective": "Compare string contents and insert distinct keys into a hash set.",
    "prerequisites": "Strings, arrays and singly linked lists.",
    "analogy": "File words in drawers by first letter. Compare the full labels within that drawer before filing a duplicate.",
    "explanation": "A set records membership. This demonstration selects a bucket from the first lowercase letter, then traverses a chain of words in that bucket. A hash collision is normal. Only character-by-character equality identifies a duplicate. Add every previously unseen key to its chain and maintain the distinct count.",
    "invariant": "Each bucket contains exactly the distinct words assigned to it so far. A key can occur only in its own bucket, so searching one chain is sufficient.",
    "pseudocode": "for each word:\n  bucket = first letter index\n  if no stored word in bucket equals it:\n    prepend it to the chain; increment distinct\n  print distinct",
    "time": "O(n²L) worst case for n words of length up to L, because the teaching hash can concentrate all keys in one bucket",
    "space": "O(nL) for stored strings and links",
    "trace": [
      [
        "Read cat",
        "Bucket c is empty. Insert cat and print one."
      ],
      [
        "Read car",
        "It collides with cat, but the strings differ. Print two."
      ],
      [
        "Read cat again",
        "Traverse the same chain and find an exact match. Count stays two."
      ],
      [
        "Read dog",
        "The d bucket is independent. Print three."
      ]
    ],
    "misconception": "Sharing one bucket does not make two keys equal. The bucket merely narrows the search.",
    "debug": "Use several different words beginning with the same letter. Every distinct spelling must count.",
    "fill": "Which comparison establishes equality once two words land in the same bucket?",
    "edgeCases": [
      "An empty input collection produces no lines.",
      "A word can be a prefix of another without being equal.",
      "All keys are nonempty lowercase ASCII tokens."
    ],
    "revision": "How does chaining resolve collisions differently from linear probing?",
    "further": "Hash the entire word and increase the number of buckets as the set grows.",
    "quiz": {
      "question": "Do car and cat count as one key because they land in the same bucket?",
      "answers": [
        "Yes",
        "No",
        "Only if car is inserted first"
      ],
      "correct": 1,
      "feedback": "The full strings differ. Both can be stored in the same chain."
    },
    "practice": {
      "title": "Track distinct reading-room labels",
      "description": "After every label arrives, report the number of distinct labels seen.",
      "format": "Read n, then n lowercase words, one per line. Print a count for each arrival.",
      "constraints": "0 ≤ n ≤ 200, 1 ≤ length ≤ 25.",
      "input": "4\ncat\ncar\ncat\ndog\n",
      "output": "1\n2\n2\n3\n",
      "hints": [
        "Use the first character to choose a chain.",
        "Check the entire string before inserting."
      ]
    },
    code: {
      c: `#include <stdio.h>
#include <string.h>
int main(void) {
    int n, distinct=0, head[26]={0}, next[201];
    char words[201][26], word[26];
    if (scanf("%d", &n) != 1) return 0;
    for (int i=0; i<n; i++) {
        scanf("%25s", word);
        int bucket=word[0]-'a', node=head[bucket];
        while (node && strcmp(words[node], word)) node=next[node];
        if (!node) {
            node=++distinct;
            strcpy(words[node], word);
            next[node]=head[bucket]; head[bucket]=node;
        }
        printf("%d\\n", distinct);
    }
    return 0;
}`,
      python: `buckets = [[] for _ in range(26)]
distinct = 0
for _ in range(int(input())):
    word = input()
    chain = buckets[ord(word[0]) - ord("a")]
    if word not in chain:
        chain.append(word)
        distinct += 1
    print(distinct)`,
      java: `import java.util.ArrayList;
import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n=in.nextInt(), distinct=0;
        var buckets=new ArrayList<ArrayList<String>>();
        for (int i=0; i<26; i++) buckets.add(new ArrayList<>());
        for (int i=0; i<n; i++) {
            String word=in.next();
            var chain=buckets.get(word.charAt(0)-'a');
            if (!chain.contains(word)) { chain.add(word); distinct++; }
            System.out.println(distinct);
        }
    }
}`,
    },
  }
]);
