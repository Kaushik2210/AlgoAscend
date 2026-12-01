import { defineTopics } from "./define.ts";

export const streamProcessing = defineTopics([
  {
    "id": "streaming-language-tools",
    "stage": 1,
    "title": "Streams, iterators, and standard libraries",
    "objective": "Process values incrementally while choosing appropriate language tools for input and output.",
    "prerequisites": "Functions, strings, and basic arithmetic.",
    "analogy": "Read a stack of dispatch slips one at a time and maintain a tally rather than copying the whole stack.",
    "explanation": "In C, stdio.h declares FILE, fscanf, and fprintf. The same read function can receive stdin or an opened file stream. For a named file, fopen may fail and an opened file should be closed with fclose. In Python, an iterator supplies one next value at a time. A generator expression lazily transforms its input, unlike a list comprehension that stores its results. Importing a module makes its library functions available. Java can use buffered input and a parameterized Iterator<Integer>, showing how a generic collection or iterator constrains its element type.",
    "invariant": "After consuming i values, the running total equals the sum of the squares of the first i even values. An odd value contributes zero.",
    "pseudocode": "read n\niterate through the next n values\nfor even values, square and accumulate\nprint the total",
    "time": "O(n) arithmetic operations",
    "space": "O(1) working space beyond a fixed input buffer and the current line",
    "trace": [
      [
        "Read 4, −3, −2, 0",
        "Each value is consumed exactly once."
      ],
      [
        "Process 4",
        "Even. Add sixteen."
      ],
      [
        "Skip −3, then process −2",
        "Add four. Squaring removes the sign."
      ],
      [
        "Read zero and finish at 20",
        "Zero is even and contributes zero."
      ]
    ],
    "misconception": "Reading a stream lazily does not mean it can be reread. Once an iterator advances, earlier values need explicit storage if they are required again.",
    "debug": "Check a negative even, a negative odd, and no input rows after n=0.",
    "fill": "Does a Python generator expression store all transformed values before summation?",
    "edgeCases": [
      "No terms gives zero.",
      "Zero is even.",
      "A 64-bit C or Java sum is needed at the input limits."
    ],
    "revision": "Which resource must be released after successfully opening a named C file?",
    "further": "Extract the C FILE-based reader into a header and source pair. Test it with a local file and with standard input.",
    "quiz": {
      "question": "What does Iterator<Integer> describe in Java?",
      "answers": [
        "An iterator whose returned elements are integers",
        "A number larger than int",
        "An iterator that automatically sorts input"
      ],
      "correct": 0,
      "feedback": "The type parameter specifies the expected element type."
    },
    "practice": {
      "title": "Tally even readings from a stream",
      "description": "Process the input readings in order and sum the squares of only the even readings.",
      "format": "Read n on the first line and one signed integer on each of the next n lines. Print the total.",
      "constraints": "0 ≤ n ≤ 350 and |reading| ≤ 10⁶.",
      "input": "4\n4\n-3\n-2\n0\n",
      "output": "20\n",
      "hints": [
        "Check divisibility by two before squaring.",
        "Use a wide accumulator in C and Java."
      ]
    },
    code: {
      c: `#include <stdio.h>
static long long tally(FILE *stream,int n){
    long long total=0;
    for(int i=0;i<n;i++){
        long long value;
        if(fscanf(stream,"%lld",&value)!=1) return -1;
        if(value%2==0) total+=value*value;
    }
    return total;
}
int main(void){
    int n;
    if(fscanf(stdin,"%d",&n)!=1) return 0;
    long long total=tally(stdin,n);
    if(total<0) return 1;
    fprintf(stdout,"%lld\\n",total);
    return 0;
}`,
      python: `from itertools import islice
import sys
n = int(sys.stdin.readline())
values = map(int, islice(sys.stdin, n))
print(sum(value * value for value in values if value % 2 == 0))`,
      java: `import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.UncheckedIOException;
import java.util.Iterator;
class Main {
    public static void main(String[] args) throws java.io.IOException {
        var input=new BufferedReader(new InputStreamReader(System.in));
        int n=Integer.parseInt(input.readLine().trim());
        try(var lines=input.lines()){
            Iterator<Integer> values=lines.limit(n).map(line->Integer.parseInt(line.trim())).iterator();
            long total=0;
            while(values.hasNext()){
                long value=values.next();
                if(value%2==0) total+=value*value;
            }
            System.out.println(total);
        } catch(UncheckedIOException failure){
            throw failure.getCause();
        }
    }
}`,
    },
  }
]);
