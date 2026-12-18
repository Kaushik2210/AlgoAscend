import { defineTopics } from "./define.ts";

export const eggCoverage = defineTopics([{
  id:"egg-drop-coverage",stage:9,minutes:16,
  title:"Egg dropping by move budget",
  objective:"Reverse the DP question to find the fewest tests that guarantee an exact threshold.",
  prerequisites:"Rolling arrays, worst-case analysis and binary search.",
  analogy:"A packaging team has a few identical samples. A failed drop consumes a sample. A successful one leaves it available for another test.",
  explanation:"Instead of trying every first floor, fix the number of drops. Let cover[e] be how many unknown floors you can resolve with e eggs and the current budget. A broken egg leaves the lower interval with one fewer egg. A surviving egg leaves the upper interval with the same count. Place the test just above the lower interval. Add both previous capacities and one tested floor. Increase the budget until it covers the building.",
  invariant:"With no moves or no eggs, no unknown floor can be resolved. One more test splits the search into a lower part, the tested floor and an upper part. Each part must fit its remaining budget. Choosing the split at the lower capacity plus one attains the sum, so the first sufficient budget is optimal.",
  pseudocode:"cover[0..eggs] = 0\nmoves = 0\nwhile cover[eggs] < floors:\n  moves += 1\n  for e from eggs down to 1:\n    cover[e] = cover[e−1] + 1 + cover[e]\nreturn moves",
  time:"O(E × M) for E eggs and M moves in the answer",
  space:"O(E) for a single row of coverage values",
  trace:[
    ["0 drops · [0, 0, 0]","Without a test, no uncertain floor is resolved. The threshold could even be below floor 1."],
    ["1 drop · [0, 1, 1]","One test can settle exactly one uncertain floor no matter how many eggs are available."],
    ["2 drops · [0, 2, 3]","Test floor 2 first. On a break we check floor 1. On survival we can check floor 3."],
    ["3 drops · [0, 3, 6]","Use the two-drop row. Two lower floors, one tested floor and three higher floors make six."],
    ["4 drops · [0, 4, 10]","Test floor 4 first. A break leaves three floors to check with one egg. Survival leaves six higher floors with two eggs. Both fit the last three drops."],
  ],
  misconception:"Updating from fewer eggs to more eggs reads the current row twice and credits an extra move.",
  debug:"With one egg the answer must equal the number of floors. With two eggs and two moves the coverage must be three.",
  fill:"Which two cells in the previous row determine the number of floors covered by the next test?",
  edgeCases:["Zero floors require no tests.","With one egg you must try floors in order.","If every floor is safe the threshold is the top floor."],
  revision:"Draw the two possible outcomes of one drop. Label each branch with both remaining resources.",
  further:"Use the previous coverage row to reconstruct the first floor to test for any building height.",
  quiz:{question:"Why update the egg count in descending order?",answers:["To reuse the new row","To read both entries from the old row","To skip the broken case"],correct:1,feedback:"The update for e depends on the old value at e − 1. Descending order preserves it."},
  practice:{
    title:"Guarantee a safe threshold",
    description:"There is an unknown highest safe floor t between 0 and F inclusive. A drop above t breaks an egg. A safe drop leaves the egg reusable. Find the fewest drops needed in the worst case to identify t exactly with E identical eggs.",
    format:"Read E and F. Print the minimum guaranteed number of drops.",
    constraints:"1 ≤ E ≤ 30 and 0 ≤ F ≤ 10000.",
    input:"2 10\n",output:"4\n",
    hints:["Ask how many floors a fixed number of tests can resolve.","Combine the previous capacities for a break and a survival, plus the tested floor."],
  },
  code:{
    c:String.raw`#include <stdio.h>

int main(void) {
    int eggs, floors, moves = 0, cover[31] = {0};
    if (scanf("%d%d", &eggs, &floors) != 2) return 1;
    while (cover[eggs] < floors) {
        moves++;
        for (int e = eggs; e >= 1; e--)
            cover[e] += cover[e - 1] + 1;
    }
    printf("%d\n", moves);
    return 0;
}`,
    python:String.raw`eggs, floors = map(int, input().split())
cover = [0] * (eggs + 1)
moves = 0
while cover[eggs] < floors:
    moves += 1
    for e in range(eggs, 0, -1):
        cover[e] += cover[e - 1] + 1
print(moves)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int eggs = in.nextInt(), floors = in.nextInt();
        int[] cover = new int[eggs + 1];
        int moves = 0;
        while (cover[eggs] < floors) {
            moves++;
            for (int e = eggs; e >= 1; e--)
                cover[e] += cover[e - 1] + 1;
        }
        System.out.println(moves);
    }
}`,
  },
}]);
