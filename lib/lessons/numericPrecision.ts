import { defineTopics } from "./define.ts";

export const numericPrecision = defineTopics([
  {
    "id": "fixed-point-rounding",
    "stage": 1,
    "title": "Numeric types and exact fixed-point arithmetic",
    "objective": "Choose an integer scale and apply a stated rounding rule without floating-point error.",
    "prerequisites": "Integer division, remainders and signed values.",
    "analogy": "Keep balances in whole cents instead of decimal dollars, just as a ruler can record whole millimeters.",
    "explanation": "A binary floating-point type can approximate many decimal fractions. When the input contract defines an exact decimal scale, store its smallest unit as an integer instead. A percentage represented in basis points uses 10,000 as its divisor. Multiply in a wide type first, then use quotient and remainder to round. To round half away from zero consistently across languages, round the magnitude and restore its sign.",
    "invariant": "The magnitude of the unrounded result is numerator divided by 10,000. Adding one to the quotient exactly when the remainder reaches half the divisor implements the rounding rule.",
    "pseudocode": "numerator = amount × basis_points\nmagnitude = absolute value of numerator\nq, r = quotient and remainder after dividing magnitude by 10000\nif r ≥ 5000: increment q\nprint q with the original sign",
    "time": "O(q) for q records with fixed-width inputs",
    "space": "O(1) beyond scanner buffers",
    "trace": [
      [
        "Amount −105 cents, rate 1000 basis points",
        "The rate is ten percent. Multiply to get numerator −105000."
      ],
      [
        "Absolute quotient 10, remainder 5000",
        "The exact magnitude is 10.5 cents."
      ],
      [
        "Round the magnitude to 11",
        "The remainder is exactly half of 10000."
      ],
      [
        "Restore the sign → −11",
        "The stated rule rounds a tie away from zero."
      ]
    ],
    "misconception": "Using a floating-point cast truncates rather than applying this rounding rule. It can also lose an exact halfway boundary.",
    "debug": "Try both signs at the half boundary and a result immediately below half.",
    "fill": "Why should the sign be applied after comparing the remainder?",
    "edgeCases": [
      "Zero prints as 0.",
      "Rates above 100 percent are permitted.",
      "A negative amount can round to zero."
    ],
    "revision": "Which operand must be widened before the multiplication in C and Java?",
    "further": "Implement half-to-even by comparing the remainder and inspecting quotient parity on ties.",
    "quiz": {
      "question": "How does −10.5 round under the stated rule?",
      "answers": [
        "−10",
        "−11",
        "0"
      ],
      "correct": 1,
      "feedback": "The magnitude rounds from 10.5 to 11, then the original sign is restored."
    },
    "practice": {
      "title": "Round scaled balance corrections",
      "description": "Scale each signed amount by an integer rate and print the rounded result in the same units. Ties round away from zero.",
      "format": "Read q and q lines amount rate. Print round(amount×rate/10000) for each line.",
      "constraints": "0 ≤ q ≤ 250, |amount| ≤ 10⁹, and 0 ≤ rate ≤ 20000.",
      "input": "3\n105 1000\n-105 1000\n99 1000\n",
      "output": "11\n-11\n10\n",
      "hints": [
        "Use a 64-bit product in C and Java.",
        "Apply the rounding test to the magnitude."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void){
    const long long scale=10000;
    int q;
    if(scanf("%d",&q)!=1) return 0;
    while(q--){
        long long amount,rate;
        scanf("%lld%lld",&amount,&rate);
        long long raw=amount*rate;
        long long magnitude=raw<0?-raw:raw;
        long long rounded=magnitude/scale+(magnitude%scale>=scale/2);
        printf("%lld\\n",raw<0?-rounded:rounded);
    }
    return 0;
}`,
      python: `SCALE = 10_000
for _ in range(int(input())):
    amount, rate = map(int, input().split())
    raw = amount * rate
    quotient, remainder = divmod(abs(raw), SCALE)
    rounded = quotient + (remainder >= SCALE // 2)
    print(-rounded if raw < 0 else rounded)`,
      java: `import java.util.Scanner;
class Main {
    public static void main(String[] args){
        var in=new Scanner(System.in);
        final long scale=10_000;
        int q=in.nextInt();
        for(int i=0;i<q;i++){
            long raw=in.nextLong()*in.nextLong();
            long magnitude=Math.abs(raw);
            long rounded=magnitude/scale+(magnitude%scale>=scale/2?1:0);
            System.out.println(raw<0?-rounded:rounded);
        }
    }
}`,
    },
  }
]);
