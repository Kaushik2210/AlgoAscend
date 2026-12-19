import { defineTopics } from "./define.ts";

export const tradeLimit = defineTopics([{
  id:"limited-trades",stage:14,minutes:30,
  title:"Coding mock: Limited token trades",
  objective:"Maximize the score from at most k buy-and-sell pairs using separate balances while holding a token and after selling.",
  prerequisites:"State transitions, rolling arrays and maximizing a DP value.",
  analogy:"A token booth changes its price daily. Keep one record for the best score while carrying a token, and another for the best score with empty hands.",
  explanation:"For budget t, sell[t] is the best score with no token and at most t completed trades. Hold[t] is the best balance while carrying a token after at most t−1 sales. Each day either rest, sell from the previous holding balance, or buy from yesterday’s smaller budget. Update t from k down to 1 and compute sell before hold. That preserves the previous day’s values and allows one action per day.",
  invariant:"Every legal history ends in rest, purchase or sale. A purchase reserves one remaining sale. A sale closes a held token. These transitions cover all valid histories and cannot overlap trades because each uses a previous-day state. Resting with no token is always possible at score zero.",
  pseudocode:"sell[0..k] = 0, hold[1..k] = −infinity\nfor price in order:\n  for t from k down to 1:\n    sell[t] = max(sell[t], hold[t] + price)\n    hold[t] = max(hold[t], sell[t−1] − price)\nreturn sell[k]",
  time:"O(n × (k + 1)) including reading all prices when k is zero",
  space:"O(k + 1) for the two balance arrays",
  trace:[
    ["Day 1 · price 2","Prices are 2, 6, 1, 3 and 6. Each row number is a trade budget. Hold 1 and Hold 2 both start at −2. Selling is optional, so both empty-hand scores stay at zero."],
    ["Day 2 · price 6","Sell a token bought at 2 to earn 4. Both budgets allow one trade. The second budget does not force a second purchase."],
    ["Day 3 · price 1","With one allowed trade the best new purchase gives −1. With two trades, the completed profit of 4 pays for a fresh token at 1 and leaves a balance of 3."],
    ["Day 4 · price 3","Sell from the holding balance of 3 to reach 6. Keep the alternative of still holding at a balance of 3. Tomorrow’s price is 6."],
    ["Day 5 · price 6","Selling the second token now gives 3 + 6 = 9. The two trades earn 6 − 2 and 6 − 1. With one trade the best possible result is only 5."],
  ],
  misconception:"A holding balance can be positive because it includes profit from earlier sales. It is still a state with one token in hand.",
  debug:"Run a strictly decreasing price list. Taking no trades must beat every loss-making sale.",
  fill:"Why must the purchase for budget t read the previous day’s sell[t−1]?",
  edgeCases:["A budget of zero gives zero.","A single day cannot complete a trade.","No token may remain at the end."],
  revision:"Trace the two balances at price 1 and explain why different budgets yield different purchase values.",
  further:"Add a fixed point fee on each sale and identify which transition needs to change.",
  quiz:{question:"Yesterday a smaller budget had an empty-hand score of 7. What balance would a new purchase at 4 produce?",answers:["−4","3","11"],correct:1,feedback:"The purchase spends 4 of the earlier score of 7 and leaves a balance of 3."},
  practice:{
    title:"Plan the token exchanges",
    description:"Begin with zero points and no token. Each day you may rest, buy one token if empty-handed, or sell the token you hold. A purchase subtracts the day’s price and a sale adds it. Negative running balances are allowed. Finish empty-handed after at most k completed trades and maximize the final points.",
    format:"Read n k followed by n daily prices. Print the maximum final score.",
    constraints:"1 ≤ n ≤ 500, 0 ≤ k ≤ 50 and 0 ≤ prices ≤ 10000. At most one action per day.",
    input:"5 2\n2 6 1 3 6\n",output:"9\n",
    hints:["Keep separate scores for owning a token and having empty hands.","Use descending budgets. Update the sale before replacing its holding balance."],
  },
  code:{
    c:String.raw`#include <stdio.h>
int main(void) {
    int n, k, hold[51], sell[51] = {0};
    if (scanf("%d%d", &n, &k) != 2) return 1;
    for (int t = 1; t <= k; t++) hold[t] = -1000000000;
    for (int i = 0; i < n; i++) {
        int price;
        if (scanf("%d", &price) != 1) return 1;
        for (int t = k; t >= 1; t--) {
            if (hold[t] + price > sell[t]) sell[t] = hold[t] + price;
            if (sell[t-1] - price > hold[t]) hold[t] = sell[t-1] - price;
        }
    }
    printf("%d\n", sell[k]);
    return 0;
}`,
    python:String.raw`import sys

numbers = (int(x) for line in sys.stdin for x in line.split())
n, k = next(numbers), next(numbers)
sell = [0] * (k + 1)
hold = [float('-inf')] * (k + 1)
for _ in range(n):
    price = next(numbers)
    for t in range(k, 0, -1):
        sell[t] = max(sell[t], hold[t] + price)
        hold[t] = max(hold[t], sell[t-1] - price)
print(sell[k])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), k = in.nextInt();
        int[] sell = new int[k+1], hold = new int[k+1];
        Arrays.fill(hold, -1000000000);
        for (int i = 0; i < n; i++) {
            int price = in.nextInt();
            for (int t = k; t >= 1; t--) {
                sell[t] = Math.max(sell[t], hold[t] + price);
                hold[t] = Math.max(hold[t], sell[t-1] - price);
            }
        }
        System.out.println(sell[k]);
    }
}`,
  },
}]);
