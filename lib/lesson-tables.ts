// Snapshots use row-major cell numbers, starting at zero. A dot means that
// the example has not filled a cell yet. Zero is a computed value.
type TableFrame = { cells:string[]; focus:number[]; sources:number[]; note:string };
export type LessonTable = { title:string; rows:string[]; columns:string[]; frames:TableFrame[] };

function frame(values:string, focus:number[], note:string, sources:number[] = []): TableFrame {
  return {cells:values.split(/\s+/),focus,note,sources};
}

export const lessonTables: Record<string,LessonTable> = {
  "two-cursors":{
    title:"Movement by prefix and idle digit",rows:["1","18","181","1819"],columns:["0","1","8","9"],
    frames:[
      frame("8 — — 1  · · · ·  · · · ·  · · · ·",[0,3],"One press leaves either 0 or 9 idle. The cheaper option costs one."),
      frame("8 — — 1  15 2 — 8  · · · ·  · · · ·",[5],"Moving 9 to 8 leaves 1 idle at a total cost of two.",[3]),
      frame("8 — — 1  15 2 — 8  22 9 2 15  · · · ·",[10],"Reusing the cursor at 1 costs nothing and parks the other cursor at 8.",[5]),
      frame("8 — — 1  15 2 — 8  22 9 2 15  30 3 10 23",[13],"One more step from 8 to 9 gives the minimum cost of three.",[10]),
    ],
  },
  "divisible-grid-routes":{
    title:"Path counts by cell and remainder",rows:["0,0","0,1","0,2","1,0","1,1","1,2"],columns:["0","1","2"],
    frames:[
      frame("0 1 0  1 0 0  0 0 1  · · ·  · · ·  · · ·",[1,3,8],"Along the top row the remainder changes from one to zero to two."),
      frame("0 1 0  1 0 0  0 0 1  0 1 0  · · ·  · · ·",[10],"Adding three preserves remainder one at the bottom left.",[1]),
      frame("0 1 0  1 0 0  0 0 1  0 1 0  0 1 1  · · ·",[13,14],"Two paths reach the bottom middle with different remainders.",[3,10]),
      frame("0 1 0  1 0 0  0 0 1  0 1 0  0 1 1  1 2 0",[15,16],"Adding two shifts one path to zero and two paths to one.",[8,13,14]),
    ],
  },
  "merge-k-piles":{
    title:"Merge charges by interval",rows:["0–2","1–3","2–4","0–4"],columns:["Sum","Prior","Cost"],
    frames:[
      frame("· · ·  · · ·  · · ·  17 · ·",[9],"The last merge must include all seventeen units."),
      frame("9 0 9  8 0 8  · · ·  17 · ·",[2,5],"The middle triple saves one over the first triple.",[0,3]),
      frame("9 0 9  8 0 8  9 0 9  17 · ·",[8],"The rightmost triple costs nine too.",[6]),
      frame("9 0 9  8 0 8  9 0 9  17 8 25",[11,10],"The best earlier charge is eight. Add the final seventeen.",[5,9]),
    ],
  },
  "row-mask-gardens":{
    title:"Layouts by row and final mask",rows:["0","1","2","3"],columns:["00","01","10"],
    frames:[
      frame("1 0 0  · · ·  · · ·  · · ·",[0],"Start with one empty layout."),
      frame("1 0 0  1 0 1  · · ·  · · ·",[3,4,5],"Only the right cell is open. Its mask is 10.",[0]),
      frame("1 0 0  1 0 1  2 2 1  · · ·",[6,7,8],"Five histories reach the end of row two.",[3,5]),
      frame("1 0 0  1 0 1  2 2 1  5 3 0",[10],"A left plant can follow 00 or 10. Together they give three.",[6,8]),
    ],
  },
  "scrambled-strings":{
    title:"Match each piece to its reverse",rows:["A","BC","ABC"],columns:["Keep","Swap","Any"],
    frames:[
      frame("Y — Y  · · ·  · · ·",[0,2],"A matches A. A single letter cannot be split."),
      frame("Y — Y  N Y Y  · · ·",[3,4,5],"BC can become CB by swapping the two letters."),
      frame("Y — Y  N Y Y  N · ·",[6],"Keeping the first cut fails. Check the swapped order next."),
      frame("Y — Y  N Y Y  N Y Y",[8,7],"Both pieces match. Put CB before A to obtain CBA.",[2,5]),
    ],
  },
  "switch-columns":{
    title:"Minimum sum by row and last column",rows:["1","2","3","4"],columns:["A","B","C"],
    frames:[
      frame("2 2 7  · · ·  · · ·  · · ·",[0,1],"Two columns share the lowest first price."),
      frame("2 2 7  3 8 4  · · ·  · · ·",[3,4,5],"Each column can use a two at another index.",[0,1]),
      frame("2 2 7  3 8 4  6 6 4  · · ·",[6,7,8],"Column A must use the previous four. C can use three.",[3,5]),
      frame("2 2 7  3 8 4  6 6 4  7 5 11",[10,11,9],"B pays four plus one. C pays six plus five.",[6,8]),
    ],
  },
  "equal-buckets":{
    title:"Open fill by high and low mask bits",rows:["00","01","10","11"],columns:["00","01","10","11"],
    frames:[
      frame("0 · · ·  · · · ·  · · · ·  · · · ·",[0],"Join row and column bits. Start at 0000."),
      frame("0 1 2 3  3 0 X ·  · · · ·  · · · ·",[5,6],"0101 seals the first group. X means impossible.",[1]),
      frame("0 1 2 3  3 0 X 2  2 3 0 1  X 2 3 ·",[7],"Add the unused 2 to the completed group state.",[5]),
      frame("0 1 2 3  3 0 X 2  2 3 0 1  X 2 3 0",[15],"The last item seals the second group.",[7]),
    ],
  },
  "distinct-palindromes":{
    title:"Distinct spellings by outer letter",rows:["C","CC","BCC","BCCB"],columns:["B","C","Total"],
    frames:[
      frame("0 1 1  · · ·  · · ·  · · ·",[1,2],"One C gives one word."),
      frame("0 1 1  0 2 2  · · ·  · · ·",[4,5],"Two C positions spell C and CC."),
      frame("0 1 1  0 2 2  1 2 3  · · ·",[6,7,8],"A single B adds one. Save the CC total for the next step.",[4]),
      frame("0 1 1  0 2 2  1 2 3  4 2 6",[11,9,10],"Wrap both CC spellings in B, then count B and BB too.",[5,7]),
    ],
  },
  "end-multipliers":{
    title:"Best score by round and left picks",rows:["0","1","2","3"],columns:["0","1","2","3"],
    frames:[
      frame("0 — — —  · · — —  · · · —  · · · ·",[0],"No picks means no score."),
      frame("0 — — —  6 -4 — —  · · · —  · · · ·",[4,5],"The first multiplier doubles either endpoint.",[0]),
      frame("0 — — —  6 -4 — —  3 12 -19 —  · · · ·",[9,8,10],"Right then left turns a negative factor into six extra points.",[4,5]),
      frame("0 — — —  6 -4 — —  3 12 -19 —  23 16 32 -15",[14],"Take the left 5 after scoring twelve. The other route to this cell gives −7.",[9,10]),
    ],
  },
  "rotating-dial":{
    title:"Cost by prefix and dial position",rows:["0","B","BC","BCA"],columns:["A₀","B₁","B₆","C₅"],
    frames:[
      frame("0 — — —  — · · —  — — — ·  · — — —",[0],"Start at A with no presses. Subscripts show dial indices."),
      frame("0 — — —  — 2 3 —  — — — ·  · — — —",[5,6],"B at 1 is cheaper now. Keep the alternative at 6.",[0]),
      frame("0 — — —  — 2 3 —  — — — 5  · — — —",[11],"The second B reaches C for five instead of seven.",[5,6]),
      frame("0 — — —  — 2 3 —  — — — 5  9 — — —",[12],"Wrap from 5 through 6 and 7 to 0, then press A.",[11]),
    ],
  },
  "delayed-removals":{
    title:"Score the end or join a match",rows:["B","A+2","All"],columns:["End","Join","Best"],
    frames:[
      frame("· — ·  · — ·  6 · ·",[6],"Taking the final pair first leaves two single tiles."),
      frame("1 — 1  · — ·  6 · ·",[0,2],"Remove the separator B for one point."),
      frame("1 — 1  9 — 9  6 · ·",[3,5],"The first A receives two saved copies. Three squared is nine."),
      frame("1 — 1  9 — 9  6 10 10",[8,7],"Join earns one plus nine. The better plan scores ten.",[2,5,6]),
    ],
  },
  "permutation-ranks":{
    title:"Counts by length and last rank",rows:["1","2","3","4"],columns:["1","2","3","4"],
    frames:[
      frame("1 — — —  · · — —  · · · —  · · · ·",[0],"One runner has rank one."),
      frame("1 — — —  0 1 — —  · · · —  · · · ·",[4,5],"A rise can only finish at two here.",[0]),
      frame("1 — — —  0 1 — —  1 1 0 —  · · · ·",[8,9,10],"A fall accepts the old rank equal to the new rank.",[4,5]),
      frame("1 — — —  0 1 — —  1 1 0 —  0 1 2 2",[14,12,13,15],"Rank three takes 1 + 1. All endings together give five.",[8,9]),
    ],
  },
  "solid-rectangles":{
    title:"Rectangles ending at each cell and running total",rows:["R1","R2","R3"],columns:["1","2","3","Total"],
    frames:[
      frame("1 0 1 2  · · · ·  · · · ·",[0,2,3],"Row 101 gives two isolated rectangles."),
      frame("1 0 1 2  2 2 0 6  · · · ·",[7],"Add the second row’s four rectangles to the first two.",[3,4,5,6]),
      frame("1 0 1 2  2 2 0 6  3 · · ·",[8],"Three vertical ones give three rectangles of width one here."),
      frame("1 0 1 2  2 2 0 6  3 4 0 13",[11],"The middle cell adds four. With the other three, the last row contributes seven.",[7,8,9,10]),
    ],
  },
  "increasing-swap-cost":{
    title:"Minimum prefix cost by last orientation",rows:["Keep","Swap"],columns:["1","2","3","4"],
    frames:[
      frame("0 · · ·  5 · · ·",[0,4],"Both first orientations work. Keeping is free."),
      frame("0 0 · ·  5 6 · ·",[1,5],"Both comparisons pass. The free prefix wins for either ending.",[0,4]),
      frame("0 0 0 ·  5 6 13 ·",[2,6],"A tie blocks crossing. Keep each orientation unchanged.",[1,5]),
      frame("0 0 0 13  5 6 13 1",[7,3],"Only crossing works. Flip the last pair for one.",[2,6]),
    ],
  },
  "optimal-chain-count":{
    title:"Optimal cost and ways by chain length",rows:["1","2","3","4"],columns:["Cost","Ways"],
    frames:[
      frame("0 1  · ·  · ·  · ·",[0,1],"One matrix needs no multiplication."),
      frame("0 1  8 1  · ·  · ·",[2,3],"Each two-matrix chain has one split.",[0,1]),
      frame("0 1  8 1  16 2  · ·",[4,5],"Both three-matrix plans tie at sixteen.",[0,1,2,3]),
      frame("0 1  8 1  16 2  24 5",[7,6],"The three final splits contribute two, one and two plans.",[0,1,2,3,4,5]),
    ],
  },
  "playlist-cooldown":{
    title:"Playlists by length and distinct songs",rows:["0","1","2","3","4"],columns:["0","1","2","3"],
    frames:[
      frame("1 0 0 0  0 3 0 0  · · · ·  · · · ·  · · · ·",[5],"Each first song creates a different playlist.",[0]),
      frame("1 0 0 0  0 3 0 0  0 0 6 0  · · · ·  · · · ·",[10],"Each first song permits two different second songs.",[5]),
      frame("1 0 0 0  0 3 0 0  0 0 6 0  0 0 6 6  · · · ·",[14,15],"The third position admits one replay and one new track.",[10]),
      frame("1 0 0 0  0 3 0 0  0 0 6 0  0 0 6 6  0 0 6 18",[19],"Six first appearances and twelve replays complete the list.",[14,15]),
    ],
  },
  "equal-towers":{
    title:"Shorter height by gap after each block",rows:["+2","+3","+5"],columns:["0","1","2","3","4","5"],
    frames:[
      frame("0 — 0 — — —  · · · · · ·  · · · · · ·",[0,2],"A zero is reachable. A dash marks an impossible gap."),
      frame("0 — 0 — — —  0 2 0 0 — 0  · · · · · ·",[7,11],"Add 3 to either side of a gap of 2. The new gap is 1 or 5.",[2]),
      frame("0 — 0 — — —  0 2 0 0 — 0  · 2 3 2 3 0",[16],"Use the gap of 1. Adding 5 to the lower tower leaves a gap of 4.",[7]),
      frame("0 — 0 — — —  0 2 0 0 — 0  5 2 3 2 3 0",[12],"A five-unit gap becomes zero. Each tower now stands five units high.",[6,11]),
    ],
  },
  "nonempty-dot-product":{
    title:"Best nonempty score by prefix ending value",rows:["2","1","−2"],columns:["3","0","−6"],
    frames:[
      frame("6 · ·  · · ·  · · ·",[0],"The first pair earns six."),
      frame("6 6 6  · · ·  · · ·",[1,2],"Skip the last two columns to keep the first pair.",[0]),
      frame("6 6 6  6 6 6  · · ·",[4,5],"The middle pair adds zero. The diagonal score stays six.",[0,1,2]),
      frame("6 6 6  6 6 6  6 6 18",[8],"Two negatives contribute twelve on top of the middle six.",[4,5,7]),
    ],
  },
  "inversion-distribution":{
    title:"Permutations by size and inversion count",rows:["n=1","n=2","n=3","n=4"],columns:["0","1","2"],
    frames:[
      frame("1 0 0  · · ·  · · ·  · · ·",[0],"The one-element arrangement is sorted."),
      frame("1 0 0  1 1 0  · · ·  · · ·",[3,4],"Inserting 2 creates zero or one new pair.",[0]),
      frame("1 0 0  1 1 0  1 2 2  · · ·",[8],"Two permutations of size three have exactly two inversions.",[3,4,5]),
      frame("1 0 0  1 1 0  1 2 2  1 3 5",[11],"The previous three counts combine to give five.",[6,7,8]),
    ],
  },
  "interval-overprinting":{
    title:"Strokes by first and last position",rows:["1a","2b","3c","4a"],columns:["1a","2b","3c","4a"],
    frames:[
      frame("1 · · ·  — 1 · ·  — — 1 ·  — — — 1",[0,5,10,15],"One letter fits in one stroke."),
      frame("1 2 · ·  — 1 2 ·  — — 1 2  — — — 1",[1,6,11],"Every pair needs two strokes.",[5,10,15]),
      frame("1 2 3 ·  — 1 2 3  — — 1 2  — — — 1",[2,7],"Each triple costs three. Now look for a match across the whole word.",[6,11]),
      frame("1 2 3 3  — 1 2 3  — — 1 2  — — — 1",[3],"Share the final a stroke with the first a and repaint bc.",[6,15]),
    ],
  },
  "exact-color-runs":{
    title:"Minimum cost by runs and ending color",rows:["1 R","1 B","2 R","2 B"],columns:["1","2","3","4"],
    frames:[
      frame("1 · · ·  7 · · ·  — · · ·  — · · ·",[0,4],"Panel one always starts a single run."),
      frame("1 2 · ·  7 13 · ·  — 8 · ·  — 7 · ·",[9,13],"Only a switch can create the second run.",[0,4]),
      frame("1 2 4 ·  7 13 14 ·  — 8 10 ·  — 7 3 ·",[14],"The first blue panel is cheapest after two reds. Blue costs 2 on panel 4.",[1,13]),
      frame("1 2 4 10  7 13 14 16  — 8 10 16  — 7 3 5",[15],"Extend blue for five. Switching here costs six.",[2,14]),
    ],
  },
  "profitable-plans":{
    title:"Plan counts by spending and capped profit",rows:["Cost 0","Cost 1","Cost 2","Cost 3"],columns:["0","1","2+"],
    frames:[
      frame("1 0 0  0 0 0  0 0 0  0 0 0",[0],"The empty plan has zero cost and zero profit."),
      frame("1 0 0  0 1 0  0 0 0  0 0 0",[4],"Taking A creates a second plan. Skipping A keeps the empty one.",[0]),
      frame("1 0 0  0 1 0  0 1 0  0 0 1",[7,11],"B alone falls short. A and B together meet the target.",[0,4]),
      frame("1 0 0  0 1 0  0 1 0  0 0 2",[11],"C alone and A plus B share the same capped profit cell.",[0]),
    ],
  },
  "bounded-distributions":{
    title:"Ways to distribute each total",rows:["None","A","A+B","A+B+C"],columns:["0","1","2","3"],
    frames:[
      frame("1 0 0 0  1 1 0 0  · · · ·  · · · ·",[4,5],"A can take at most one pass.",[0]),
      frame("1 0 0 0  1 1 0 0  1 2 2 1  · · · ·",[10],"Add the counts for earlier totals zero through two.",[4,5,6]),
      frame("1 0 0 0  1 1 0 0  1 2 2 1  1 3 5 ·",[14],"At total two, the three source columns start at zero.",[8,9,10]),
      frame("1 0 0 0  1 1 0 0  1 2 2 1  1 3 5 5",[15],"Slide right. One way leaves and one way enters.",[9,10,11]),
    ],
  },
  "palindromic-index-sets":{
    title:"Palindromes by first and last allowed position",rows:["1a","2b","3b","4a"],columns:["1a","2b","3b","4a"],
    frames:[
      frame("1 · · ·  — 1 · ·  — — 1 ·  — — — 1",[0,5,10,15],"Each diagonal cell counts one singleton."),
      frame("1 2 · ·  — 1 3 ·  — — 1 2  — — — 1",[1,6,11],"Only the middle pair has matching letters.",[0,5,10,15]),
      frame("1 2 4 ·  — 1 3 4  — — 1 2  — — — 1",[2,7],"Each length-three interval counts four selections after removing its overlap.",[1,5,6,10,11]),
      frame("1 2 4 9  — 1 3 4  — — 1 2  — — — 1",[3],"The matching ends give four plus four plus one.",[2,7]),
    ],
  },
  "disjoint-segment-sum":{
    title:"Exact segment totals by prefix length",rows:["End 1","Best 1","End 2","Best 2"],columns:["1","2","3","4","5","6"],
    frames:[
      frame("4 · · · · ·  4 · · · · ·  — · · · · ·  — · · · · ·",[0,6],"A single item can start one segment. Two are impossible."),
      frame("4 -1 · · · ·  4 4 · · · ·  — -1 · · · ·  — -1 · · · ·",[13,19],"With two items, two segments must use both.",[6]),
      frame("4 -1 3 5 · ·  4 4 4 5 · ·  — -1 7 9 · ·  — -1 7 9 · ·",[14,15,21],"Start a new segment at 3, then extend it with 2.",[7,13]),
      frame("4 -1 3 5 4 ·  4 4 4 5 5 ·  — -1 7 9 8 ·  — -1 7 9 9 ·",[16,22],"The best total ending here drops to 8. The prefix best stays 9.",[9,15,21]),
      frame("4 -1 3 5 4 8  4 4 4 5 5 8  — -1 7 9 8 12  — -1 7 9 9 12",[23,17],"Extending the segment through the small loss beats starting fresh.",[10,16,22]),
    ],
  },
  "line-break-cost":{
    title:"Minimum penalty starting at each word",rows:["Cost"],columns:["1","2","3","4","End"],
    frames:[
      frame("· · · · 0",[4],"No words remain after the paragraph."),
      frame("· · 16 0 0",[2,3],"Word 4 can stand alone for free. Word 3 needs its own earlier line.",[4]),
      frame("· 1 16 0 0",[1],"Putting words 2 and 3 together leaves one blank. Word 4 finishes the paragraph for free.",[2,3]),
      frame("10 1 16 0 0",[0],"Break after word 1. Pay 9 on that line and 1 for the remaining words.",[1,2]),
    ],
  },
  "shortest-common-supersequence":{
    title:"Shortest length for the two remaining suffixes",rows:["ab","b","∅"],columns:["ac","c","∅"],
    frames:[
      frame("· · 2  · · 1  2 1 0",[2,5,6,7,8],"An empty suffix leaves exactly the other suffix to copy."),
      frame("· · 2  · 2 1  2 1 0",[4],"For b and c, either first letter gives length two.",[5,7]),
      frame("· 3 2  3 2 1  2 1 0",[1,3],"Both off-diagonal subproblems need three characters.",[2,4,6]),
      frame("3 3 2  3 2 1  2 1 0",[0],"Share the initial a and follow the diagonal. Break the next tie with b.",[4]),
    ],
  },
  "distinct-subsequence-strings":{
    title:"Counts after each prefix",rows:["Removed","All","Nonempty"],columns:["∅","a","ab","abc","abca"],
    frames:[
      frame("0 · · · ·  1 · · · ·  0 · · · ·",[5,10],"Start with the empty string. Exclude it from the answer."),
      frame("0 0 0 · ·  1 2 4 · ·  0 1 3 · ·",[6,7,12],"The first two letters each double the number of strings.",[5]),
      frame("0 0 0 0 ·  1 2 4 8 ·  0 1 3 7 ·",[8,13],"A new letter creates eight strings including the empty one.",[7]),
      frame("0 0 0 0 1  1 2 4 8 15  0 1 3 7 14",[14,9,4],"Remove one repeated string and then exclude the empty string.",[8,5]),
    ],
  },
  "limited-trades":{
    title:"Best balance after each day",rows:["Hold 1","Sell 1","Hold 2","Sell 2"],columns:["D1","D2","D3","D4","D5"],
    frames:[
      frame("-2 · · · ·  0 · · · ·  -2 · · · ·  0 · · · ·",[0,10],"The first purchase costs 2. A sale is optional, so resting still pays zero."),
      frame("-2 -2 · · ·  0 4 · · ·  -2 -2 · · ·  0 4 · · ·",[6,16],"Both budgets allow a sale at 6 after buying at 2.",[0,10]),
      frame("-2 -2 -1 · ·  0 4 4 · ·  -2 -2 3 · ·  0 4 4 · ·",[2,12],"After taking 4 profit, pay 1 to hold another token.",[6]),
      frame("-2 -2 -1 -1 ·  0 4 4 4 ·  -2 -2 3 3 ·  0 4 4 6 ·",[18],"Selling at 3 raises the two-trade profit to 6.",[12]),
      frame("-2 -2 -1 -1 -1  0 4 4 4 5  -2 -2 3 3 3  0 4 4 6 9",[19],"Wait for 6 and the previous holding balance of 3 becomes 9.",[13,18]),
    ],
  },
  "one-mismatch-window":{
    title:"Suffix lengths along the main diagonal",rows:["Exact","≤1 error"],columns:["1 a=a","2 b≠x","3 c=c","4 a=a"],
    frames:[
      frame("1 · · ·  1 · · ·",[0,4],"The first pair matches, so both suffixes reach length one."),
      frame("1 0 · ·  1 2 · ·",[1,5],"Spend the mismatch on b and x. Only the earlier exact run may extend.",[0]),
      frame("1 0 1 ·  1 2 3 ·",[2,6],"Matching c extends the two lengths independently.",[1,5]),
      frame("1 0 1 2  1 2 3 4",[3,7],"The final a grows the exact run to two and the tolerant run to four.",[2,6]),
    ],
  },
  "arithmetic-subsequences":{
    title:"Sequences by difference and ending value",rows:["+2","+4","+6","Total"],columns:["2","4","6","8"],
    frames:[
      frame("0 · · ·  0 · · ·  0 · · ·  0 · · ·",[0,4,8,12],"Difference rows count lengths of at least two. Total counts all lengths of at least three so far."),
      frame("0 1 · ·  0 0 · ·  0 0 · ·  0 0 · ·",[1,13],"Store the first pair for later. The answer stays zero.",[0,12]),
      frame("0 1 2 ·  0 0 1 ·  0 0 0 ·  0 0 1 ·",[2,6,14],"One extension and a new pair give two entries for difference 2.",[1,13]),
      frame("0 1 2 3  0 0 1 1  0 0 0 1  0 0 1 3",[3,7,11,15],"Two extensions raise the cumulative answer from one to three.",[2,14]),
    ],
  },
  "boolean-parenthesization":{
    title:"True / false counts by first and last operand",rows:["A","B","C","D"],columns:["A","B","C","D"],
    frames:[
      frame("1/0 · · ·  — 0/1 · ·  — — 1/0 ·  — — — 1/0",[0,5,10,15],"Each single digit has just one outcome."),
      frame("1/0 1/0 · ·  — 0/1 1/0 ·  — — 1/0 1/0  — — — 1/0",[1,6,11],"Each neighboring pair happens to evaluate to true.",[0,5,10,15]),
      frame("1/0 1/0 1/1 ·  — 0/1 1/0 2/0  — — 1/0 1/0  — — — 1/0",[2,7],"The first triple can go either way. The other triple is always true.",[0,1,5,6,10,11,15]),
      frame("1/0 1/0 1/1 2/3  — 0/1 1/0 2/0  — — 1/0 1/0  — — — 1/0",[3],"Two groupings are true and three are false.",[0,7,1,11,2,15]),
    ],
  },
  "shift-partition":{
    title:"Minimum total by shifts and jobs finished",rows:["1 shift","2 shifts"],columns:["1","2","3","4","5"],
    frames:[
      frame("6 6 6 7 7  — · · · ·",[0,1,2,3,4],"With one shift, track the largest load in each prefix."),
      frame("6 6 6 7 7  — 8 10 · ·",[6,7],"Split the first three jobs after job 1 or job 2. Both cost 10.",[0,1]),
      frame("6 6 6 7 7  — 8 10 13 ·",[8],"Every legal second shift ending at job 4 includes the 7.",[0,1,2]),
      frame("6 6 6 7 7  — 8 10 13 10",[9],"End the first shift after job 4 and pay just 3 for the second shift.",[3]),
    ],
  },
  "burst-balloons":{
    title:"Best reward by first and last balloon",rows:["A","B","C"],columns:["A","B","C"],
    frames:[
      frame("3 · ·  — 15 ·  — — 5",[0,4,8],"Single removals use the two original neighbors."),
      frame("3 30 ·  — 15 ·  — — 5",[1],"Leave A until last in A through B. C remains outside.",[4]),
      frame("3 30 ·  — 15 30  — — 5",[5],"Leave C until last in B through C. A remains outside.",[4]),
      frame("3 30 35  — 15 30  — — 5",[2],"Remove A and B optimally, then collect 5 for C.",[1]),
    ],
  },
  "optimal-search-tree":{
    title:"Minimum search cost by first and last key",rows:["A","B","C"],columns:["A","B","C"],
    frames:[
      frame("4 · ·  — 2 ·  — — 6",[0,4,8],"A single key needs one comparison per search."),
      frame("4 8 ·  — 2 ·  — — 6",[1],"Place A above B to charge only B twice.",[0,4]),
      frame("4 8 ·  — 2 10  — — 6",[5],"Place C above B in the second pair.",[4,8]),
      frame("4 8 20  — 2 10  — — 6",[2],"Choose C as root and reuse the A through B interval.",[1]),
    ],
  },
  "wildcard-prefix-dp":{
    title:"Text prefixes against pattern prefixes",rows:["Empty","a","ab","aba","abac"],columns:["Empty","a","a*","a*c"],
    frames:[
      frame("1 0 0 0  · · · ·  · · · ·  · · · ·  · · · ·",[0],"Only the empty pattern matches the empty text here."),
      frame("1 0 0 0  0 1 1 0  · · · ·  · · · ·  · · · ·",[6],"The star borrows the match to its left.",[5,2]),
      frame("1 0 0 0  0 1 1 0  0 0 1 0  · · · ·  · · · ·",[10],"The star consumes b using the cell above.",[9,6]),
      frame("1 0 0 0  0 1 1 0  0 0 1 0  0 0 1 0  · · · ·",[14],"The star now covers ba.",[13,10]),
      frame("1 0 0 0  0 1 1 0  0 0 1 0  0 0 1 0  0 0 1 1",[19],"The final literal c uses the diagonal match.",[14]),
    ],
  },
  "subsequence-embeddings":{
    title:"Ways to form each target prefix",rows:["Empty","bab","babg","babgba","babgbag"],columns:["Empty","b","ba","bag"],
    frames:[
      frame("1 0 0 0  · · · ·  · · · ·  · · · ·  · · · ·",[0],"The empty selection contributes one way."),
      frame("1 0 0 0  1 2 1 0  · · · ·  · · · ·  · · · ·",[5,6],"Two starting indices give just one ordered pair.",[0]),
      frame("1 0 0 0  1 2 1 0  1 2 1 1  · · · ·  · · · ·",[11],"Append g to the one existing pair.",[6,7]),
      frame("1 0 0 0  1 2 1 0  1 2 1 1  1 3 4 1  · · · ·",[13,14],"A new b makes three starts. The new a extends all three.",[9,10]),
      frame("1 0 0 0  1 2 1 0  1 2 1 1  1 3 4 1  1 3 4 5",[19],"One earlier match plus four that use the final g.",[14,15]),
    ],
  },
  "minimum-start-energy":{
    title:"Energy needed before each cell",rows:["Top","Middle","Bottom"],columns:["Left","Center","Right"],
    frames:[
      frame("· · ·  · · ·  · · 2",[8],"A final loss of 1 requires 2 on entry."),
      frame("· · ·  · · ·  1 4 2",[6,7],"Backtrack along the only available direction.",[8]),
      frame("· · ·  3 6 1  1 4 2",[3,4,5],"At the center, going right is cheaper than going down.",[6,7,8]),
      frame("· 4 7  3 6 1  1 4 2",[1,2],"The top middle bonus reduces a requirement of 6 to 4.",[4,5]),
      frame("6 4 7  3 6 1  1 4 2",[0],"Choose the smaller neighbor and compensate for the first loss.",[1,3]),
    ],
  },
  "monotone-deque-jumps":{
    title:"Best score and previous tile",rows:["Score","From"],columns:["0","1","2","3","4","5"],
    frames:[
      frame("6 · · · · ·  — · · · · ·",[0],"Start with tile 0 at the front of the deque."),
      frame("6 1 · · · ·  — 0 · · · ·",[1,7],"Tile 1 has only one predecessor.",[0]),
      frame("6 1 3 · · ·  — 0 0 · · ·",[2,8],"Tile 2 replaces the weaker tile 1 at the back.",[0]),
      frame("6 1 3 7 · ·  — 0 0 2 · ·",[3,9],"Tile 0 expires. The front moves to tile 2.",[2]),
      frame("6 1 3 7 5 9  — 0 0 2 3 3",[5,11],"Skip tile 4 and collect 2 on the last tile.",[3]),
    ],
  },
  "egg-drop-coverage":{
    title:"Floors covered by moves and eggs",rows:["0","1","2","3","4"],columns:["0 eggs","1 egg","2 eggs"],
    frames:[
      frame("0 0 0  0 · ·  0 · ·  0 · ·  0 · ·",[0,1,2],"The top row and left column have no testing capacity."),
      frame("0 0 0  0 1 1  0 · ·  0 · ·  0 · ·",[4,5],"The first test adds one floor.",[0,1,2]),
      frame("0 0 0  0 1 1  0 2 3  0 · ·  0 · ·",[8],"One lower floor and one upper floor surround the test.",[4,5]),
      frame("0 0 0  0 1 1  0 2 3  0 3 6  0 · ·",[11],"Two floors below and three above make 2 + 1 + 3.",[7,8]),
      frame("0 0 0  0 1 1  0 2 3  0 3 6  0 4 10",[14],"Three floors below and six above cover the ten-floor building.",[10,11]),
    ],
  },
  "palindrome-cut-budget":{
    title:"Minimum pieces by prefix length",rows:["Pieces"],columns:["0","1","2","3","4","5"],
    frames:[
      frame("0 · · · · ·",[0],"The empty prefix uses no pieces."),
      frame("0 1 1 · · ·",[1,2],"Both a and aa are complete palindromes.",[0]),
      frame("0 1 1 2 3 ·",[3,4],"Append b and then c as separate pieces.",[2]),
      frame("0 1 1 2 3 2",[5],"Use the prefix of length 2 followed by bcb. Two pieces mean one cut.",[2]),
    ],
  },
  "target-sign-count":{
    title:"Ways by prefix length and signed sum",rows:["0","1","2","3"],columns:["−2","−1","0","1","2"],
    frames:[
      frame("0 0 1 0 0  · · · · ·  · · · · ·  · · · · ·",[2],"Row 0 has one assignment at zero."),
      frame("0 0 1 0 0  0 1 0 1 0  · · · · ·  · · · · ·",[6,8],"Move the count at zero one place left and right.",[2]),
      frame("0 0 1 0 0  0 1 0 1 0  0 2 0 2 0  · · · · ·",[11,13],"Choosing the sign of zero doubles each count.",[6,8]),
      frame("0 0 1 0 0  0 1 0 1 0  0 2 0 2 0  2 0 4 0 2",[17],"Two ways arrive from each neighbor. Their counts add to four.",[11,13]),
    ],
  },
  "optimal-endgame-dp":{
    title:"Best margin by first and last card index",rows:["0","1","2","3"],columns:["0","1","2","3"],
    frames:[
      frame("8 · · ·  — 15 · ·  — — 3 ·  — — — 7",[0,5,10,15],"A one-card interval gives its entire value to the player about to move."),
      frame("8 7 · ·  — 15 12 ·  — — 3 4  — — — 7",[1,6,11],"Compare the two ends of each pair. The difference is the margin.",[0,5,10,15]),
      frame("8 7 −4 ·  — 15 12 11  — — 3 4  — — — 7",[2,7],"For cards 0 to 2, both 8 − 12 and 3 − 7 give −4.",[1,6,11]),
      frame("8 7 −4 11  — 15 12 11  — — 3 4  — — — 7",[3],"Taking 7 leaves the opponent with −4. Your final margin is 11.",[2,7]),
    ],
  },
  "minimum-cut-order-cost":{
    title:"Cost by left and right endpoint",rows:["0","2","4","7"],columns:["2","4","7","10"],
    frames:[
      frame("0 · · ·  — 0 · ·  — — 0 ·  — — — 0",[0,5,10,15],"Adjacent marks have nothing left to cut."),
      frame("0 4 · ·  — 0 5 ·  — — 0 6  — — — 0",[1,6,11],"One internal mark means paying the full length once.",[0,5,10,15]),
      frame("0 4 11 ·  — 0 5 13  — — 0 6  — — — 0",[2,7],"For [0, 7] add 7 to min(5, 4). For [2, 10] add 8 to min(6, 5).",[1,6,11]),
      frame("0 4 11 20  — 0 5 13  — — 0 6  — — — 0",[3],"First cut at 4. Its two pieces cost 4 and 6, so pay 10 + 4 + 6.",[1,11]),
    ],
  },
  "two-courier-grid":{
    title:"Best score by courier columns A and B",rows:["A0","A1","A2"],columns:["B0","B1","B2"],
    frames:[
      frame("· · 5  · · ·  · · ·",[2],"At row 0 the couriers must start in columns 0 and 2. Collect 2 + 3."),
      frame("· 15 8  · 14 16  · · ·",[4],"Row 1 has four reachable pairs. At (1, 1) count the middle 9 only once."),
      frame("· 15 8  · 14 16  · · ·",[5],"To finish in columns 0 and 2, look back at four possible pairs in row 1. The best is (1, 2).",[1,2,4]),
      frame("22 23 29  22 16 22  27 23 22",[2],"Row 2 adds 7 + 6 to 16. Select (0, 2) to compare its score with row 1."),
    ],
  },
  "coin-change-dp":{
    title:"Fewest coins by amount",rows:["Coins"],columns:["0","1","2","3","4","5","6"],
    frames:[
      frame("0 · · · · · ·",[0],"An empty payment costs zero coins."),
      frame("0 1 2 1 1 2 ·",[3,4,5],"3 and 4 each need one coin. A 4 and a 1 make 5.",[0,1]),
      frame("0 1 2 1 1 2 2",[6],"Amount 3 plus another 3 gives the minimum.",[5,3,2]),
    ],
  },
  "longest-common-subsequence":{
    title:"Common subsequence length",rows:["∅","A","AB","ABC"],columns:["∅","A","AC"],
    frames:[
      frame("0 0 0  0 · ·  0 · ·  0 · ·",[0,1,2,3,6,9],"An empty prefix has no matches."),
      frame("0 0 0  0 1 ·  0 · ·  0 · ·",[4],"Matching A extends the diagonal by 1.",[0]),
      frame("0 0 0  0 1 1  0 1 1  0 · ·",[8],"B and C differ. Keep the better neighbor.",[5,7]),
      frame("0 0 0  0 1 1  0 1 1  0 1 2",[11],"Both prefixes end in C. Add 1 to the diagonal.",[7]),
    ],
  },
  "grid-path-dp":{
    title:"Paths to each square",rows:["Top","Bottom"],columns:["0","1","2"],
    frames:[
      frame("· · ×  · · ·",[2],"The wall blocks the top right square."),
      frame("1 1 0  · · ·",[0,1,2],"Walking right gives one path up to the wall."),
      frame("1 1 0  1 2 ·",[4],"Top and left contribute one each.",[1,3]),
      frame("1 1 0  1 2 2",[5],"Only the left neighbor contributes.",[2,4]),
    ],
  },
  "zero-one-knapsack":{
    title:"Best value by capacity",rows:["Best"],columns:["0","1","2","3","4"],
    frames:[
      frame("0 0 0 0 0",[0],"Start with no items."),
      frame("0 0 3 3 3",[2,3,4],"One item fits at capacities 2, 3 and 4."),
      frame("0 0 3 3 3",[4],"Read the old value at capacity 2 before adding 5.",[2]),
      frame("0 0 5 5 8",[4],"The previous 3 plus 5 gives 8. Now smaller capacities can update."),
    ],
  },
  "edit-distance":{
    title:"Edits between prefixes",rows:["∅","c","ca","cat"],columns:["∅","c","cu","cut"],
    frames:[
      frame("0 1 2 3  1 · · ·  2 · · ·  3 · · ·",[0,1,2,3,4,8,12],"Each border counts insertions or deletions."),
      frame("0 1 2 3  1 0 · ·  2 · · ·  3 · · ·",[5],"Matching c costs nothing.",[0]),
      frame("0 1 2 3  1 0 1 2  2 1 1 ·  3 · · ·",[10],"Replacing a with u adds one edit.",[5]),
      frame("0 1 2 3  1 0 1 2  2 1 1 2  3 2 2 1",[15],"The last t matches. Copy the diagonal.",[10]),
    ],
  },
  "longest-increasing-subsequence":{
    title:"Smallest tail by length",rows:["Tail"],columns:["1","2","3"],
    frames:[
      frame("4 · ·",[0],"4 ends the first singleton."),
      frame("1 5 ·",[0,1],"Lower the first tail to 1 and extend with 5."),
      frame("1 2 ·",[1],"The next 2 replaces the same entry.",[0]),
      frame("1 2 3",[2],"3 is larger than the last tail.",[1]),
    ],
  },
  "fibonacci-memoization":{
    title:"Memoized Fibonacci values",rows:["F"],columns:["0","1","2","3","4"],
    frames:[
      frame("0 1 · · ·",[4],"The request for F(4) needs two unfinished values.",[2,3]),
      frame("0 1 1 · ·",[2],"Store F(0) + F(1).",[0,1]),
      frame("0 1 1 2 ·",[3],"Reuse the cached F(2).",[1,2]),
      frame("0 1 1 2 3",[4],"The final addition reads two cached results.",[2,3]),
    ],
  },
  "digit-dp":{
    title:"Prefixes by sum remainder",rows:["Loose","Tight"],columns:["0","1","2"],
    frames:[
      frame("0 0 0  1 0 0",[3],"The empty prefix matches the bound."),
      frame("1 1 0  0 0 1",[0,1,5],"Only prefix 2 still matches the bound.",[3]),
      frame("8 8 7  0 0 1",[0,1,2,5],"There are 23 loose numbers and one tight number, 23."),
      frame("8 8 7  0 0 1",[0,3],"Sum both states in remainder column 0 to get 8."),
    ],
  },
  "bitmask-dp":{
    title:"Lowest cost by used booths",rows:["Cost"],columns:["00","01","10","11"],
    frames:[
      frame("0 · · ·",[0],"Mask 00 has no assignments."),
      frame("0 5 1 ·",[1,2],"Booth 1 is cheaper for the first worker.",[0]),
      frame("0 5 1 3",[3],"Extend 10 by assigning booth 0 for 2.",[2]),
      frame("0 5 1 3",[3],"The alternative costs 5 + 8. Keep the lower cost.",[1]),
    ],
  },
  "tree-dp":{
    title:"Independent set weight",rows:["0","1","2","3","4"],columns:["Take","Skip"],
    frames:[
      frame("· ·  · ·  · ·  · ·  · ·",[0,1],"Solve child subtrees before their parents."),
      frame("· ·  · ·  2 0  5 0  4 0",[4,5,6,7,8,9],"A leaf contributes its weight or zero."),
      frame("· ·  7 9  2 0  5 0  4 0",[2,3],"Skipping 1 allows both children 3 and 4.",[6,8]),
      frame("12 11  7 9  2 0  5 0  4 0",[0,1],"Taking the root gives 3 + 9 + 0.",[3,5]),
    ],
  },
  "probability-dp":{
    title:"Outcome counts by successes",rows:["Start","Roll 1","Roll 2"],columns:["0","1","2"],
    frames:[
      frame("1 0 0  · · ·  · · ·",[0],"There is one empty outcome."),
      frame("1 0 0  4 2 0  · · ·",[3,4],"Two faces succeed and four fail.",[0]),
      frame("1 0 0  4 2 0  8 20 8",[7],"Four ways to fail then four to succeed, plus two times two.",[3,4]),
      frame("1 0 0  4 2 0  8 20 8",[7],"20 favorable outcomes among 8 + 20 + 8 = 36.",[6,8]),
    ],
  },
  "dag-dp":{
    title:"Route counts by vertex",rows:["Ways"],columns:["0","1","2","3"],
    frames:[
      frame("1 0 0 0",[0],"Start with the single empty route."),
      frame("1 1 1 0",[1,2],"Both successors inherit one route.",[0]),
      frame("1 1 1 2",[3],"Two different final edges contribute.",[1,2]),
      frame("1 1 1 2",[3],"Vertex 3 has no further successors."),
    ],
  },
  "interval-dp":{
    title:"Matrix chain cost by endpoints",rows:["A","B","C"],columns:["A","B","C"],
    frames:[
      frame("0 · ·  — 0 ·  — — 0",[0,4,8],"One matrix needs no multiplication."),
      frame("0 1500 ·  — 0 ·  — — 0",[1],"A × B costs 10 × 30 × 5.",[0,4]),
      frame("0 1500 ·  — 0 9000  — — 0",[5],"B × C costs 30 × 5 × 60.",[4,8]),
      frame("0 1500 4500  — 0 9000  — — 0",[2],"Compare 1500 + 3000 with 9000 + 18000.",[1,5]),
    ],
  },
  "knapsack-variants":{
    title:"Best value by capacity",rows:["Best"],columns:["0","1","2","3","4","5","6","7"],
    frames:[
      frame("0 0 0 0 0 0 0 0",[0],"Start with an empty bag."),
      frame("0 0 3 3 6 6 9 9",[2,4,6],"Ascending capacity allows repeated weight-2 items."),
      frame("0 0 3 3 6 6 9 14",[7],"Descending capacity reads 6 at capacity 4 and adds 8.",[4]),
      frame("0 0 3 8 8 11 11 14",[7],"Finish the descending pass. The best value stays 14."),
    ],
  },
  "divide-and-conquer-dp":{
    title:"Two-group cost by split",rows:["Left","Right","Total"],columns:["1","2","3"],
    frames:[
      frame("1 9 36  · · ·  · · ·",[0,1,2],"Square each eligible prefix sum."),
      frame("1 9 36  81 49 16  82 58 52",[6,7,8],"Add the squared sum of the remaining suffix."),
      frame("1 9 36  81 49 16  82 58 52",[8],"Split 3 has the lowest cost.",[2,5]),
      frame("1 9 36  81 49 16  82 58 52",[8],"The groups sum to 6 and 4, so 36 + 16 = 52.",[2,5]),
    ],
  },
  "convex-hull-trick":{
    title:"Line values and jump costs",rows:["Line 0","Line 1","DP"],columns:["x=0","x=2","x=5"],
    frames:[
      frame("0 · ·  — — ·  0 · ·",[0,6],"The first line is constant at zero."),
      frame("0 0 ·  — — ·  0 7 ·",[7],"At 2, add 2² + 3 to line 0.",[1]),
      frame("0 0 0  — — -9  0 7 ·",[5],"At 5, −4 × 5 + 11 beats 0.",[2]),
      frame("0 0 0  — — -9  0 7 19",[8],"Restore the common terms to get −9 + 25 + 3.",[5]),
    ],
  },
  "knuth-optimization":{
    title:"Merge candidates for piles 0–2",rows:["Subcost","Total"],columns:["Split 0","Split 1"],
    frames:[
      frame("5 3  · ·",[0,1],"Merging the right pair costs 5. The left pair costs 3."),
      frame("5 3  · ·",[2,3],"Neighboring optima restrict the split to 0 or 1."),
      frame("5 3  11 ·",[2],"Add the total pile weight of 6.",[0]),
      frame("5 3  11 9",[3],"Split 1 is cheaper by 2.",[1,2]),
    ],
  },
  "weighted-interval-scheduling-dp":{
    title:"Best reward by finish time",rows:["Best"],columns:["0","2","4","6"],
    frames:[
      frame("0 · · ·",[0],"No completed jobs means zero reward."),
      frame("0 4 · ·",[1],"Take the first short job.",[0]),
      frame("0 4 10 ·",[2],"One long job beats two short jobs paying 8.",[0,1]),
      frame("0 4 10 13",[3],"The final job starts at 4, so add 3 to 10.",[2]),
    ],
  },
  "domino-frontier-dp":{
    title:"Ways by column and outgoing mask",rows:["Start","1","2","3"],columns:["00","11"],
    frames:[
      frame("1 0  · ·  · ·  · ·",[0],"Start without any protruding tiles."),
      frame("1 0  1 1  · ·  · ·",[2,3],"A vertical placement clears the mask. Two horizontal tiles fill it.",[0]),
      frame("1 0  1 1  2 1  · ·",[4,5],"Both previous masks can reach 00.",[2,3]),
      frame("1 0  1 1  2 1  3 —",[6],"Discard overhangs beyond the board.",[4,5]),
    ],
  },
  "count-longest-increasing-subsequences":{
    title:"Best length and count by last value",rows:["Length","Count"],columns:["1","2","3"],
    frames:[
      frame("1 · ·  1 · ·",[0,3],"The first 1 starts a singleton."),
      frame("1 · ·  2 · ·",[3],"Another 1 adds an ending of the same length."),
      frame("1 · 2  2 · 2",[2,5],"Either 1 extends to 3.",[0,3]),
      frame("1 2 2  2 2 2",[1,4],"Either 1 extends to 2. The two best counts sum to 4.",[0,3]),
    ],
  },
  "bit-parallel-subset-sum":{
    title:"Reachable sums up to 11",rows:["0–5","6–11"],columns:["+0","+1","+2","+3","+4","+5"],
    frames:[
      frame("0 · · · · ·  · · · · · ·",[0],"Each filled position names a reachable sum."),
      frame("0 · · 3 · ·  · · · · · ·",[3],"Shift the bit for 0 by three places.",[0]),
      frame("0 · · 3 · 5  · · 8 · · ·",[5,8],"Add 5 to both old sums.",[0,3]),
      frame("0 · · 3 · 5  6 · 8 9 · 11",[6,9,11],"Add 6 to the previous row of reachable sums. 5 + 6 hits 11.",[0,3,5]),
    ],
  },
  "counting-topological-orders-with-subsets":{
    title:"Valid prefixes by completed set",rows:["Count"],columns:["∅","1","2","12","123"],
    frames:[
      frame("1 · · · ·",[0],"One empty ordering."),
      frame("1 1 1 · ·",[1,2],"Tasks 1 and 2 are both ready.",[0]),
      frame("1 1 1 2 ·",[3],"Both orders reach the same set.",[1,2]),
      frame("1 1 1 2 2",[4],"Only task 3 remains. Both prefixes extend.",[3]),
    ],
  },
  "palindrome-insertions-interval-dp":{
    title:"Insertions by substring endpoints",rows:["0 a","1 b","2 c","3 a"],columns:["0 a","1 b","2 c","3 a"],
    frames:[
      frame("0 · · ·  — 0 · ·  — — 0 1  — — — 0",[11],"The pair ca needs one insertion.",[10,15]),
      frame("0 1 · ·  — 0 1 2  — — 0 1  — — — 0",[7],"For bca, add 1 to the cheaper of bc and ca.",[6,11]),
      frame("0 1 2 ·  — 0 1 2  — — 0 1  — — — 0",[6],"The inner pair bc costs one insertion.",[5,10]),
      frame("0 1 2 1  — 0 1 2  — — 0 1  — — — 0",[3],"The two a endpoints match. Copy dp[1][2].",[6]),
    ],
  },
  "maximum-weight-matching-on-a-tree":{
    title:"Best matching weight",rows:["1","2","3","4","5"],columns:["Blocked","Free"],
    frames:[
      frame("· ·  · ·  0 0  0 0  0 0",[4,5,6,7,8,9],"A leaf cannot match a child."),
      frame("· ·  0 9  0 0  0 0  0 0",[2,3],"Vertex 2 can take edge 2–4 only when free.",[6,7,8,9]),
      frame("9 ·  0 9  0 0  0 0  0 0",[0],"Leaving the root unmatched keeps both child optima.",[3,5]),
      frame("9 13  0 9  0 0  0 0  0 0",[1],"Take edge 1–3 for 4 and keep 9 from subtree 2.",[3,4]),
    ],
  },
};
