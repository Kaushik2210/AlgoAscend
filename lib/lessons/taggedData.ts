import { defineTopics } from "./define.ts";

export const taggedData = defineTopics([
  {
    "id": "tagged-records",
    "stage": 1,
    "title": "Tagged records, C unions, and Java interfaces",
    "objective": "Represent records with different payload types and dispatch according to the record kind.",
    "prerequisites": "Records, functions, integers, and strings.",
    "analogy": "A form has either a meter reading or a text note. Its label tells the reader which field to interpret.",
    "explanation": "A C union lets members share storage. A separate tag records which member was written, and code reads the member matching that tag. Pass the containing struct by pointer when a function should inspect it without copying it. Python can store a label and value in a tuple. Java can model the rule as an interface with different implementing classes. Calling the method through the interface demonstrates polymorphism.",
    "invariant": "The stored tag and payload agree. Every score is computed using the rule for its own record kind.",
    "pseudocode": "for each record:\n  read its kind and corresponding payload\n  call the score rule for that kind\n  add the score to the total\nprint total",
    "time": "O(qL) for q records of maximum label length L",
    "space": "O(L) for the current record",
    "trace": [
      [
        "Record N −5",
        "The tag says its payload is a number."
      ],
      [
        "Record W relay",
        "The tag says its payload is a word. Its contribution is five."
      ],
      [
        "Record N 7",
        "Read the numeric member again and add seven."
      ],
      [
        "Total 7",
        "Every record selects one rule. No rule reads another record type’s storage."
      ]
    ],
    "misconception": "The tag does not change automatically when a union member is written. Keep the tag and active member consistent.",
    "debug": "Mix a negative numeric record and a word that starts with n. The kind token controls parsing.",
    "fill": "Which member should the C function read for a W record?",
    "edgeCases": [
      "Zero records prints zero.",
      "A numeric score can reduce the total.",
      "A one-letter word contributes one."
    ],
    "revision": "What does the Java interface let the caller do without checking a concrete class?",
    "further": "Put the C type and score declaration in a header and definitions in a separate source file.",
    "quiz": {
      "question": "Why keep a separate tag next to a C union?",
      "answers": [
        "To indicate which member is active",
        "To give members separate storage",
        "To make numeric values unsigned"
      ],
      "correct": 0,
      "feedback": "Members share storage. The tag tells the program which representation was written."
    },
    "practice": {
      "title": "Score mixed sensor records",
      "description": "Sum the scores of numeric readings and word records.",
      "format": "Read q, followed by q lines N integer or W word. Numeric scores equal their integer. Word scores equal the ASCII word length. Print the combined score.",
      "constraints": "0 ≤ q ≤ 200, |integer| ≤ 10⁶, and 1 ≤ word length ≤ 20. Words contain lowercase ASCII letters.",
      "input": "3\nN -5\nW relay\nN 7\n",
      "output": "7\n",
      "hints": [
        "Read the kind before parsing the payload.",
        "Keep the scoring rule alongside its data representation."
      ]
    },
    code: {
      c: `#include <stdio.h>
#include <string.h>
typedef struct {
    char kind;
    union { int number; char word[21]; } payload;
} Reading;
static int score(const Reading *reading) {
    if(reading->kind=='N') return reading->payload.number;
    return (int)strlen(reading->payload.word);
}
int main(void){
    int q,total=0;
    if(fscanf(stdin,"%d",&q)!=1) return 0;
    while(q--){
        Reading item;
        if(fscanf(stdin," %c",&item.kind)!=1) return 1;
        if(item.kind=='N'){
            if(fscanf(stdin,"%d",&item.payload.number)!=1) return 1;
        } else if(fscanf(stdin,"%20s",item.payload.word)!=1) return 1;
        total+=score(&item);
    }
    fprintf(stdout,"%d\\n",total);
    return 0;
}`,
      python: `def score(reading):
    kind, payload = reading
    return int(payload) if kind == "N" else len(payload)

total = 0
for _ in range(int(input())):
    reading = tuple(input().split())
    total += score(reading)
print(total)`,
      java: `import java.util.Scanner;
class Main {
    interface Reading { int score(); }
    static abstract class SensorRecord implements Reading {}
    static class NumberRecord extends SensorRecord {
        private final int value;
        NumberRecord(int value){this.value=value;}
        @Override public int score(){return value;}
    }
    static class WordRecord extends SensorRecord {
        private final String text;
        WordRecord(String text){this.text=text;}
        @Override public int score(){return text.length();}
    }
    public static void main(String[] args){
        var in=new Scanner(System.in);
        int q=in.nextInt(),total=0;
        for(int i=0;i<q;i++){
            String kind=in.next();
            Reading reading=kind.equals("N")?new NumberRecord(in.nextInt()):new WordRecord(in.next());
            total+=reading.score();
        }
        System.out.println(total);
    }
}`,
    },
  }
]);
