export type TraceQuestion = {
  step:number;
  prompt:string;
  options:[string,string,string];
  answer:string;
  hint:string;
  reason:string;
};

// The visible step is one-based. The following frame demonstrates the answer.
function ask(step:number,prompt:string,options:TraceQuestion["options"],answer:string,hint:string,reason:string):TraceQuestion {
  return {step,prompt,options,answer,hint,reason};
}

export const traceQuestions:Record<string,TraceQuestion> = {
  "second-distinct-walk":ask(2,"How often should we expand the two equal prices at vertex 1?",["Twice","Once","Never"],"Once",
    "Compare the outgoing choices for both entries.","Both entries cost 2 at the same vertex. One expansion covers every continuation."),
  "optimal-endgame-dp":ask(3,"Taking the rightmost 7 leaves your opponent a margin of −4. What margin do you secure?",["−3","3","11"],"11",
    "Subtract the margin from your opponent’s point of view.","Your lead is 7 − (−4) = 11."),
  "discounted-route":ask(3,"How much will the lower route cost if you halve the fare of 9?",["5","6","9"],"5",
    "Round down before adding the first fare.","The discounted ticket costs 4. Including the first fare brings the total to 5."),
  "parallel-build-schedule":ask(2,"Tasks finish at 7 and 5. When can packaging start?",["5","7","12"],"7",
    "Both tasks must finish. Their workers run at the same time.","Packaging waits for the later finish, at time 7."),
  "palindrome-cut-budget":ask(3,"Append b to aabc. How many palindrome pieces do you need for aabcb?",["1","3","2"],"2",
    "Look for a palindrome longer than one letter at the end.","Keep aa together and use bcb as the last piece. One cut separates them."),
  "target-sign-count":ask(2,"The next number is zero. How many ways will reach sum 1?",["2","1","0"],"2",
    "Count sign choices even when both land in the same cell.","Both +1 +0 and +1 −0 reach 1."),
  "safe-workflow-states":ask(2,"After removing the dependency on 3, how many pending exits remain at 0?",["0","2","1"],"1",
    "Find the branch from 0 that can still lead into a cycle.","The exit to 1 still leads to the cycle."),
  "alternating-color-route":ask(2,"Which edge lets you reach vertex 1 with a different arrival color?",["0 → 1","2 → 1","1 → 3"],"2 → 1",
    "The last edge must have color 1 and end at vertex 1.","Entering from 2 permits a departure on color 0."),
  "minimum-cut-order-cost":ask(3,"If you cut at 4 first, what total will the board of length 10 cost?",["20","10","21"],"20",
    "Add the cost of the first cut and both remaining pieces.","The bill is 10 + 4 + 6 = 20."),
  "two-courier-grid":ask(3,"The couriers have 16. What will they collect in total by finishing on 7 and 6?",["23","27","29"],"29",
    "The destination cells are different. Count both.","Adding both rewards gives 16 + 7 + 6 = 29."),
};
