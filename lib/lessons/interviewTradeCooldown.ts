import { defineTopics } from "./define.ts";

export const interviewTradeCooldown = defineTopics([{
  id: "trading-with-a-cooldown",
  stage: 14,
  title: "Interview drill: trading with a one-day cooldown",
  objective: "Model purchase, sale, and cooldown as separate end-of-day DP states.",
  prerequisites: "Dynamic programming, state transitions, and impossible-state sentinels.",
  analogy: "Every time you sell a collectible, the exchange makes you wait a full day before you may buy again.",
  explanation: "Maintain the best cash balance for three states at the end of each day. Holding means you own one item, sold means you sold today, and free means you own nothing and did not sell today. An item bought today must come from yesterday's free state. To sell today, you must have held the item yesterday. Waiting turns yesterday's sold state into free, so the cooldown occupies one full day.",
  invariant: "Each state holds the maximum cash over all legal action sequences ending in that state. Every transition reads the previous day's balances, and the final result comes from a state that owns nothing.",
  pseudocode: "hold = sold = -infinity; free = 0\nfor each price:\n  next_hold = max(hold, free - price)\n  next_sold = hold + price if hold is reachable, else -infinity\n  next_free = max(free, sold)\n  hold, sold, free = next_hold, next_sold, next_free\nprint max(free, sold)",
  time: "O(n) with a constant number of transitions per day",
  space: "O(1) auxiliary DP space. The Python input parser buffers the prices",
  trace: [
    ["Prices [1, 2, 3, 0, 2]", "Start free with cash zero. On day one, buying produces a holding balance of minus one."],
    ["After day 2: hold = −1, sold = 1, free = 0", "Selling at two yields one, but that sold state cannot buy tomorrow."],
    ["After day 3: hold = −1, sold = 2, free = 1", "The free balance of one comes from selling on day two and cooling down on day three."],
    ["After day 4: hold = 1, sold = −1, free = 2", "The holding balance of one comes from buying at zero after the cooldown."],
    ["After day 5: hold = 1, sold = 3, free = 2", "Selling the item bought at zero yields the best completed profit of three."],
  ],
  misconception: "Merging sold into free before computing the next holding state can let the same path sell and then buy too early.",
  debug: "On prices [1, 4, 0, 5], the answer is five. The profit of eight would skip the cooldown.",
  fill: "Which two states can you use to get tomorrow's free balance?",
  edgeCases: ["One day cannot complete a trade.", "A declining sequence is best handled by never buying.", "A sale on the last day still contributes to the result."],
  revision: "List every legal transition and explain which missing transition enforces the cooldown.",
  further: "Extend the state machine to a two-day cooldown or charge a transaction fee.",
  quiz: {
    question: "If you sold on day 2, what is the earliest day you may buy again?",
    answers: ["Day 2", "Day 3", "Day 4"],
    correct: 2,
    feedback: "Day 3 is the full cooldown day. Buying becomes legal on day 4.",
  },
  practice: {
    title: "Maximize collectible trading profit with a cooldown",
    description: "Each day you may buy, sell, or wait. Hold at most one item, start and finish with no item, and wait one full day after each sale before buying again. Maximize total sales minus purchases.",
    format: "Read n and then n daily prices. Print the maximum profit.",
    constraints: "1 ≤ n ≤ 5000 and 0 ≤ price ≤ 10⁹.",
    input: "5\n1 2 3 0 2\n",
    output: "3\n",
    hints: ["Separate selling today from being free to buy tomorrow.", "Read all transitions from yesterday's three states and take the best completed balance at the end."],
  },
  code: {
    c: String.raw`#include <stdio.h>

int main(void) {
    const long long impossible = -1000000000000000LL;
    int n;
    long long hold = impossible, sold = impossible, free = 0;
    if (scanf("%d", &n) != 1) return 0;
    for (int day = 0; day < n; day++) {
        int price;
        scanf("%d", &price);
        long long buy = free - price;
        long long nextHold = hold > buy ? hold : buy;
        long long nextSold = hold == impossible ? impossible : hold + price;
        long long nextFree = free > sold ? free : sold;
        hold = nextHold;
        sold = nextSold;
        free = nextFree;
    }
    printf("%lld\n", free > sold ? free : sold);
    return 0;
}`,
    python: `import sys

n, *prices = map(int, sys.stdin.buffer.read().split())
impossible = -10**15
hold = sold = impossible
free = 0
for price in prices:
    next_hold = max(hold, free - price)
    next_sold = hold + price if hold != impossible else impossible
    next_free = max(free, sold)
    hold, sold, free = next_hold, next_sold, next_free
print(max(free, sold))`,
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        final long impossible = -1_000_000_000_000_000L;
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        long hold = impossible, sold = impossible, free = 0;
        for (int day = 0; day < n; day++) {
            int price = in.nextInt();
            long nextHold = Math.max(hold, free - price);
            long nextSold = hold == impossible ? impossible : hold + price;
            long nextFree = Math.max(free, sold);
            hold = nextHold;
            sold = nextSold;
            free = nextFree;
        }
        System.out.println(Math.max(free, sold));
    }
}`,
  },
}]);
