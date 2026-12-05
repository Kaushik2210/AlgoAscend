export type ComputationMode = "recursion" | "backtracking" | "dp";
type Frame = {cells: {label:string; value:string}[]; message:string; line:number; operations:number};
export const computationModes = {
  recursion: {title:"Fibonacci recursion tree", values:"", target:"5", lines:["Call fib(n)", "Return n when n is 0 or 1", "Compute fib(n−1) and fib(n−2)", "Return the sum"]},
  backtracking: {title:"Subset backtracking", values:"1, 2, 3", target:"3", lines:["Start from an empty subset", "Choose whether to include the next value", "Check the sum at a leaf", "Backtrack and count matching subsets"]},
  dp: {title:"Minimum coin-change table", values:"1, 3, 4", target:"6", lines:["Set dp[0] to zero", "Consider each coin for the current amount", "Keep the best reachable cost", "Return the target cell"]},
};

export function computationFrames(mode:ComputationMode, values:number[], target:string): Frame[] {
  if (!/^-?\d{1,3}$/.test(target.trim())) throw new Error("Enter an integer target.");
  const goal = Number(target);
  const frames:Frame[] = [];
  let operations = 0;
  function record(line:number,message:string,entries:[string,number|string][]) {
    frames.push({line,message,operations,cells:entries.map(([label,value])=>({label,value:String(value)}))});
  }

  if (mode === "recursion") {
    if (goal < 0 || goal > 7) throw new Error("Choose a Fibonacci index between 0 and 7.");
    const stack:number[] = [];
    function fib(n:number): number {
      stack.push(n);
      operations++;
      const cells = (): [string,number][] => stack.map((value,index)=>[`Depth ${index}`,value]);
      record(0,`Call fib(${n}).`,cells());
      if (n < 2) {
        record(1,`Return base value ${n}.`,cells());
        stack.pop();
        return n;
      }
      record(2,`Split fib(${n}) into fib(${n-1}) and fib(${n-2}).`,cells());
      const sum=fib(n-1)+fib(n-2);
      record(3,`fib(${n}) returns ${sum}.`,cells());
      stack.pop();
      return sum;
    }
    fib(goal);
    return frames;
  }

  if (mode === "backtracking") {
    if (values.length > 7) throw new Error("Use up to seven values for subset backtracking.");
    const chosen:number[] = [];
    let matches = 0;
    const cells = (sum:number): [string,number|string][] => [["Chosen",chosen.join(", ")||"Empty"],["Sum",sum],["Matches",matches]];
    record(0,"Start with an empty choice.",cells(0));
    function choose(index:number,sum:number) {
      operations++;
      if (index === values.length) {
        if (sum===goal) matches++;
        record(2,sum===goal?`Found a subset that sums to ${goal}.`:`This subset sums to ${sum}.`,cells(sum));
        return;
      }
      chosen.push(values[index]);
      record(1,`Include value ${values[index]} at index ${index}.`,cells(sum+values[index]));
      choose(index+1,sum+values[index]);
      chosen.pop();
      record(1,`Undo the choice and skip index ${index}.`,cells(sum));
      choose(index+1,sum);
    }
    choose(0,0);
    record(3,`Matching index subsets: ${matches}.`,cells(0));
    return frames;
  }

  if (goal < 0 || goal > 20 || values.length > 8 || values.some(value => value <= 0)) {
    throw new Error("Use up to eight positive coin values and a target from 0 to 20.");
  }
  const table:number[] = Array(goal+1).fill(Infinity);
  table[0]=0;
  const cells = (): [string,number|string][] => table.map((cost,amount)=>[String(amount),Number.isFinite(cost)?cost:"—"]);
  record(0,"Zero coins make amount zero.",cells());
  for(let amount=1;amount<=goal;amount++){
    for(const coin of values) {
      if (coin>amount) continue;
      operations++;
      const candidate = table[amount-coin]+1;
      record(1,`Try coin ${coin} using the entry for ${amount-coin}.`,cells());
      if(candidate < table[amount]){
        table[amount]=candidate;
        record(2,`Amount ${amount} can use ${candidate} coins.`,cells());
      }
    }
  }
  record(3,Number.isFinite(table[goal])?`Minimum to make ${goal} is ${table[goal]} coins.`:`${goal} cannot be made.`,cells());
  return frames;
}
