import { defineTopics } from "./define.ts";

export const contestStressTesting = defineTopics([
  {
    "id": "contest-stress-testing",
    "stage": 13,
    "title": "Randomized stress testing and upsolving",
    "objective": "Use a reproducible generator and a trusted oracle to isolate a contest bug.",
    "prerequisites": "Loops, modular arithmetic and boundary testing.",
    "analogy": "Feed the same tiny cases to a slow reference and a contest submission. A disagreement gives a concrete case to investigate after the round.",
    "explanation": "A stress test generates small instances, computes a trusted result independently, and compares a candidate implementation. Save the seed and first disagreement. This example exposes a maximum initialized to zero using signed triples. During a contest reserve time for sample and boundary checks. During upsolving, reproduce the failure, explain the faulty assumption, patch it, and keep the counterexample as a regression case.",
    "invariant": "Before trial i, every previously generated trial has produced equal answers. The fixed state transition produces the same stream in every supported language.",
    "pseudocode": "repeat trial = 1 through Q:\n  generate three values using the specified state transition\n  compute their true maximum and a candidate starting at zero\n  return trial, input, and both outputs on first disagreement\nreport PASS if no tested case disagrees",
    "time": "O(q) for q trials of fixed-size inputs",
    "space": "O(1) for a seed and one generated trial",
    "trace": [
      [
        "Oracle starts from the first value",
        "Its result may remain negative."
      ],
      [
        "Candidate starts from zero",
        "It silently includes an extra zero among the choices."
      ],
      [
        "Try [−5,−1,−7]",
        "Oracle returns −1 and candidate returns zero."
      ],
      [
        "Save that disagreement",
        "The repaired solution should pass this exact case before rerunning the random batch."
      ]
    ],
    "misconception": "A generated batch with no disagreement is evidence about those cases only. It is not a proof of correctness.",
    "debug": "Check negative-only, zero-containing, and positive-only triples before relying on generated cases.",
    "fill": "Which two artifacts make a generated failure reproducible?",
    "edgeCases": [
      "Zero trials prints PASS.",
      "A triple with maximum zero passes this candidate.",
      "Report only the first disagreement."
    ],
    "revision": "Why is an independently written oracle more useful than a second copy of the candidate?",
    "further": "Shrink a failing input while preserving disagreement, then add the smallest reproduction to a regression suite.",
    "quiz": {
      "question": "A candidate agrees with the oracle on every generated case. What is established?",
      "answers": [
        "It passed those cases",
        "It is correct for all inputs",
        "Its runtime is optimal"
      ],
      "correct": 0,
      "feedback": "A finite batch checks a finite set of cases. It can find counterexamples, but a correctness proof has a different job."
    },
    "practice": {
      "title": "Find the first failing generated case",
      "description": "Stress-test a candidate that initializes the maximum of three values to zero.",
      "format": "Read q seed. Before each generated value, update seed to (73×seed+19) mod 997. The value is seed mod 50 minus 30. Generate three values per trial. At the first disagreement print trial a b c correct candidate. If none, print PASS.",
      "constraints": "0 ≤ q ≤ 10000 and 0 ≤ seed < 997. Trials are one-based.",
      "input": "10 0\n",
      "output": "1 -11 -21 -17 -11 0\n",
      "hints": [
        "Advance the seed three times per trial.",
        "A mismatch occurs precisely when the true maximum is negative."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void){
    int q,seed;
    if(scanf("%d%d",&q,&seed)!=2) return 0;
    for(int trial=1;trial<=q;trial++){
        int values[3];
        for(int i=0;i<3;i++){seed=(73*seed+19)%997;values[i]=seed%50-30;}
        int exact=values[0],candidate=0;
        for(int i=0;i<3;i++){
            if(values[i]>exact) exact=values[i];
            if(values[i]>candidate) candidate=values[i];
        }
        if(exact!=candidate){printf("%d %d %d %d %d %d\\n",trial,values[0],values[1],values[2],exact,candidate);return 0;}
    }
    puts("PASS");
    return 0;
}`,
      python: `q, seed = map(int, input().split())
for trial in range(1, q + 1):
    values = []
    for _ in range(3):
        seed = (73 * seed + 19) % 997
        values.append(seed % 50 - 30)
    exact = max(values)
    candidate = max(0, *values)
    if exact != candidate:
        print(trial, *values, exact, candidate)
        break
else:
    print("PASS")`,
      java: `import java.util.Scanner;
class Main {
    public static void main(String[] args){
        var in=new Scanner(System.in);
        int q=in.nextInt(),seed=in.nextInt();
        for(int trial=1;trial<=q;trial++){
            int[] a=new int[3];
            for(int i=0;i<3;i++){seed=(73*seed+19)%997;a[i]=seed%50-30;}
            int exact=Math.max(a[0],Math.max(a[1],a[2])), candidate=Math.max(0,exact);
            if(exact!=candidate){
                System.out.println(trial+" "+a[0]+" "+a[1]+" "+a[2]+" "+exact+" "+candidate);
                return;
            }
        }
        System.out.println("PASS");
    }
}`,
    },
  }
]);
