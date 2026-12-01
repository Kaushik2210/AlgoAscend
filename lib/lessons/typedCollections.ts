import { defineTopics } from "./define.ts";

export const typedCollections = defineTopics([
  {
    "id": "typed-collections-and-parse-errors",
    "stage": 1,
    "title": "Collections and recoverable parse errors",
    "objective": "Collect only successfully parsed values and keep malformed records from stopping an input batch.",
    "prerequisites": "Type conversion, loops, sets, and functions.",
    "analogy": "Sort valid ticket numbers into a collection, set malformed tickets aside, and continue reading without losing good records.",
    "explanation": "Parsing is a boundary where text can fail to produce a value. Catch the specific conversion error in Python or Java around the conversion. In C, check the end pointer and range after strtol. Store valid values in a set to discard duplicate numeric IDs. Python’s list comprehension constructs a list for repeated use, while Java’s TreeSet<Integer> combines typed membership and sorted iteration.",
    "invariant": "After each input token, the collection contains exactly the distinct valid integers from the prefix. A rejected token changes no stored state.",
    "pseudocode": "start an empty set\nfor each token:\n  attempt strict decimal conversion\n  if valid and in range: add the number\nprint number of distinct values, then their sorted order",
    "time": "O(n + U) for direct membership with U possible values, or O(n log(n+1)) with ordered sets. Parsing also scans each input token.",
    "space": "O(U) for C direct membership or O(n) for stored Python and Java entries",
    "trace": [
      [
        "Tokens 7, bad, 007, −3",
        "Read each independent record."
      ],
      [
        "Insert 7",
        "A valid numeric value is added."
      ],
      [
        "Skip bad, then parse 007 as 7",
        "One conversion fails. The successful duplicate changes no membership."
      ],
      [
        "Insert −3 and print −3 7",
        "Sorted iteration gives a predictable order."
      ]
    ],
    "misconception": "Catching an exception around the whole loop stops the batch at the first invalid token. Handle conversion errors per record.",
    "debug": "Put an invalid token first and a valid value after it.",
    "fill": "Which exception indicates a failed int conversion in Python?",
    "edgeCases": [
      "Empty input records yield a count of zero and an empty second line.",
      "Leading zeros and signed zero normalize to the same numeric key.",
      "Out-of-range values are ignored."
    ],
    "revision": "How does a set differ from a list when the same numeric value arrives twice?",
    "further": "Return counts per value using a dictionary or Map<Integer,Integer> instead.",
    "quiz": {
      "question": "Where should the conversion error handler live?",
      "answers": [
        "Around the conversion for each record",
        "Around the entire batch",
        "Around the final output only"
      ],
      "correct": 0,
      "feedback": "Handling each failure separately lets the next record still be processed."
    },
    "practice": {
      "title": "Keep valid dispatch IDs",
      "description": "Collect unique signed integer IDs in range while ignoring malformed tokens.",
      "format": "Read n and n subsequent tokens, one per line. A valid token has an optional plus or minus, then decimal digits, and value from −1000 to 1000. Print the distinct count then one sorted, space-separated line.",
      "constraints": "0 ≤ n ≤ 250. Each token has 1 to 9 ASCII characters from digits, lowercase letters, plus and minus.",
      "input": "4\n7\nbad\n007\n-3\n",
      "output": "2\n-3 7\n",
      "hints": [
        "Convert each token on its own.",
        "Validate the exact syntax before relying on language-specific parsing rules."
      ]
    },
    code: {
      c: `#include <stdio.h>
#include <stdlib.h>
int main(void){
    int n, seen[2001]={0}, count=0;
    if(scanf("%d",&n)!=1) return 0;
    for(int i=0;i<n;i++){
        char text[10],*end;
        if(scanf("%9s",text)!=1) return 1;
        long value=strtol(text,&end,10);
        if(end!=text && !*end && value>=-1000 && value<=1000 && !seen[value+1000]){
            seen[value+1000]=1;count++;
        }
    }
    printf("%d\\n",count);
    int printed=0;
    for(int i=0;i<2001;i++) if(seen[i]){
        printf("%s%d",printed?" ":"",i-1000);printed=1;
    }
    puts("");
    return 0;
}`,
      python: `n = int(input())
values = set()
for _ in range(n):
    token = input()
    try:
        value = int(token)
    except ValueError:
        continue
    if -1000 <= value <= 1000:
        values.add(value)
ordered = sorted(values)
labels = [str(value) for value in ordered]
print(len(ordered))
print(" ".join(labels))`,
      java: `import java.util.Scanner;
import java.util.StringJoiner;
import java.util.TreeSet;
class Main {
    public static void main(String[] args){
        var in=new Scanner(System.in);
        int n=in.nextInt();
        var values=new TreeSet<Integer>();
        for(int i=0;i<n;i++){
            String token=in.next();
            try{
                int value=Integer.parseInt(token);
                if(value>=-1000 && value<=1000) values.add(value);
            } catch(NumberFormatException invalid){
                // Skip this malformed record and continue with the next one.
            }
        }
        var text=new StringJoiner(" ");
        for(int value:values) text.add(Integer.toString(value));
        System.out.println(values.size());
        System.out.println(text);
    }
}`,
    },
  }
]);
