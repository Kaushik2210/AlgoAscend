// Vertices keep the labels used by the worked trace. Edge numbers in a frame
// index its edge list, so parallel edges can be highlighted independently.
type Point = [number, number];
type Edge = [string, string, (number | string)?, "both"?];
type GraphStep = {
  note: string;
  focus: string[];
  via: number[];
  // In a mixed network, these edges point from their first endpoint to their second.
  oneWay?: number[];
  values?: string[];
  metric?: string;
  weights?: number[];
  count?: number;
  rejected?: number[];
  reverse?: boolean;
};

export type LessonGraph = {
  points: Point[];
  labels: string[];
  directed?: boolean;
  dashedLabel?: string;
  metric?: string;
  edges: Edge[];
  frames: GraphStep[];
};

const triangle: Point[] = [[53,151],[170,37],[287,151]];
const diamond: Point[] = [[41,101],[170,35],[170,167],[299,101]];
const square: Point[] = [[59,41],[281,41],[281,159],[59,159]];
const line: Point[] = [[38,100],[126,100],[214,100],[302,100]];
const tail: Point[] = [[40,155],[139,39],[233,155],[300,39]];
const fork: Point[] = [[38,100],[155,38],[155,162],[285,38],[285,162]];
// Consecutive labels follow the upper branch first, then the lower branch.
const pairedBranches: Point[] = [fork[0],fork[1],fork[3],fork[2],fork[4]];
const three = ["0","1","2"];
const four = ["0","1","2","3"];

function step(note:string, focus:string[], via:number[], extra:Partial<Omit<GraphStep,"note"|"focus"|"via">> = {}): GraphStep {
  return {note,focus,via,...extra};
}

export const lessonGraphs: Record<string, LessonGraph> = {
  "cancel-broadcast":{
    labels:["0","1","2","3","4"],points:[[47,45],[170,45],[293,45],[105,155],[235,155]],metric:"Initial sender",
    edges:[["0","1"],["1","2"],["3","4"]],
    frames:[
      step("Three people start the announcement.",["0","2","3"],[],{values:["1","0","1","1","0"]}),
      step("The groups have three and two listeners.",["0","3"],[0,1,2],{metric:"Group size",values:["3","3","3","2","2"]}),
      step("Only the lower pair has a single sender.",["3","4"],[2],{metric:"Senders in group",values:["2","2","2","1","1"]}),
      step("Cancel 3. Only the top group hears the message.",["3"],[0,1],{metric:"Receives message",values:["1","1","1","0","0"]}),
    ],
  },
  "tree-pickup":{
    labels:["0","1","2","3","4","5","6"],points:[[36,65],[90,104],[144,65],[196,104],[250,65],[304,104],[144,164]],metric:"Remaining degree",dashedLabel:"trimmed",
    edges:[["0","1"],["1","2"],["2","3"],["3","4"],["4","5"],["2","6"]],
    frames:[
      step("Parcels are at the two ends of the long path.",["0","5"],[0,1,2,3,4],{values:["1","2","3","2","2","1","1"]}),
      step("Trim the empty spur to 6 before using any radius.",["6"],[],{values:["1","2","2","2","2","1","0"],rejected:[5]}),
      step("The new leaves 1 and 4 wait for the second layer.",["1","4"],[1,2,3],{values:["0","1","2","2","1","0","0"],rejected:[0,4,5]}),
      step("One road remains. Walk it in both directions.",["2","3"],[2],{values:["0","0","1","1","0","0","0"],rejected:[0,1,3,4,5]}),
    ],
  },
  "unbounded-distances":{
    labels:["0","1","2","3","4"],points:[[36,100],[126,100],[212,36],[212,164],[305,164]],directed:true,metric:"Cost from 0",
    edges:[["0","1",2],["1","2",1],["2","3",1],["3","1",-4],["3","4",1]],
    frames:[
      step("The first walk to 4 costs five.",["4"],[0,1,2,4],{values:["0","2","3","4","5"]}),
      step("The return edge lowers the cost at 1 by two.",["1"],[1,2,3],{values:["0","0","3","4","5"]}),
      step("The loop has no lower bound. Inspect the road out of 3.",["1","2","3"],[1,2,3],{values:["0","−∞","−∞","−∞","5"]}),
      step("The exit also becomes unbounded. Town 0 stays finite.",["4"],[4],{values:["0","−∞","−∞","−∞","−∞"]}),
    ],
  },
  "jump-tolls":{
    labels:four,points:[[38,100],[137,100],[276,37],[276,163]],directed:true,metric:"Bill at last arrival",
    edges:[["0","1",2],["1","2",3],["2","3",1],["3","1",4]],
    frames:[
      step("Five moves split into a single hop and a block of four.",["0"],[],{values:["0","·","·","·"]}),
      step("Pay the first toll and start the long block at 1.",["1"],[0],{values:["0","2","·","·"]}),
      step("The first two hops of the block end at 3.",["3"],[1,2],{values:["0","2","5","6"]}),
      step("Returning to 2 updates its arrival bill from five to thirteen.",["2"],[3,1],{values:["0","10","13","6"]}),
    ],
  },
  "prize-walk":{
    labels:four,points:[[126,100],[214,100],[302,100],[38,100]],metric:"Prize collected",
    edges:[["0","1",2],["1","2",1],["0","3",3]],
    frames:[
      step("Collect five at the starting town.",["0"],[],{values:["5","0","0","0"]}),
      step("Going left to 3 and back earns fifteen.",["3"],[2],{values:["5","0","0","10"]}),
      step("Try the right branch. Three minutes remain for the return.",["2"],[0,1],{values:["5","4","8","0"]}),
      step("Return through 1 to 0. Repeated visits add zero.",["0"],[1,0],{values:["5","4","8","0"]}),
    ],
  },
  "maximum-layers":{
    labels:["0","1","2","3","4"],points:[[132,100],[39,38],[39,162],[218,100],[303,100]],metric:"Layer",
    edges:[["0","1"],["0","2"],["0","3"],["3","4"]],
    frames:[
      step("Root 0 uses three layers.",["0"],[2,3],{values:["1","2","2","2","3"]}),
      step("Try 1 as the root. Its neighbor 0 has layer two.",["1","0"],[0],{values:["2","1","·","·","·"]}),
      step("Vertices 2 and 3 share layer three.",["2","3"],[1,2],{values:["2","1","3","3","·"]}),
      step("The three-edge path from 1 to 4 uses four layers.",["4"],[0,2,3],{values:["2","1","3","3","4"]}),
    ],
  },
  "downhill-routes":{
    labels:four,points:diamond,metric:"Cost to 3",
    edges:[["0","1",1],["0","2",6],["1","2",2],["1","3",5],["2","3",1]],
    frames:[
      step("Measure the cheapest remaining distance to 3.",["3"],[0,2,4],{values:["4","3","1","0"]}),
      step("Count one way at 3 and inherit it at 2.",["2","3"],[4],{metric:"Route count",values:["·","·","1","1"]}),
      step("Both exits from 1 toward 2 and 3 reduce the remaining distance.",["1"],[2,3],{metric:"Route count",values:["·","2","1","1"]}),
      step("Two routes via 1 and one via 2 give three.",["0"],[0,1],{metric:"Route count",values:["3","2","1","1"]}),
    ],
  },
  "retrograde-games":{
    labels:["0","1","2","3","4"],points:pairedBranches,directed:true,metric:"Outcome",
    edges:[["0","1"],["1","2"],["0","3"],["3","4",undefined,"both"]],
    frames:[
      step("Start at 2. No move means a loss.",["2"],[],{values:["?","?","L","?","?"]}),
      step("One move into a loss proves that 1 wins.",["1"],[1],{values:["?","W","L","?","?"]}),
      step("Only one of the two exits from 0 hands over a proven win.",["0"],[2],{values:["?","W","L","?","?"]}),
      step("The two-way loop preserves a draw. Vertex 0 can choose it.",["0","3","4"],[2,3],{values:["D","W","L","D","D"]}),
    ],
  },
  "outrun-the-fire":{
    labels:["0","1","2","3","4"],points:fork,metric:"Fire time",dashedLabel:"unsafe move",
    edges:[["0","1"],["1","3"],["1","4","S"],["0","2"],["2","4"]],
    frames:[
      step("Fire starts at 3. The road marked S stops fire.",["3"],[],{values:["·","·","·","0","·"]}),
      step("Fire must go through 0 and 2 to reach town 4.",["1","4"],[1,0,3,4],{values:["2","1","3","0","4"]}),
      step("The traveler ties the fire at 1. Move to 2 instead.",["2"],[3],{metric:"Traveler time",values:["0","·","1","·","·"],rejected:[0]}),
      step("Reach town 4 two minutes before fire arrives.",["4"],[3,4],{metric:"Traveler time",values:["0","·","1","·","2"],rejected:[0]}),
    ],
  },
  "forced-road-mst":{
    labels:four,points:square,dashedLabel:"removed",
    edges:[["0","1",2],["1","2",4],["2","3",1],["3","0",7]],
    frames:[
      step("Two disjoint roads cost three in total.",["0","2"],[2,0]),
      step("The bridge between groups sets the path maximum to four.",["1","2"],[0,1,2]),
      step("Keep the new road. Pick one old road on the cycle to remove.",["3","0"],[3]),
      step("Drop road 1–2. The remaining three cost ten.",["1","2"],[0,2,3],{rejected:[1]}),
    ],
  },
  "tree-path-loads":{
    labels:["0","1","2","3","4"],points:[[206,100],[119,100],[300,100],[38,38],[38,162]],metric:"Net mark",
    edges:[["0","1"],["0","2"],["1","3"],["1","4"]],
    frames:[
      step("Meet at 0 and cancel both endpoint marks there.",["0"],[2,0,1],{values:["−2","0","1","1","0"]}),
      step("This trip stays below 1. Its two marks cancel at 1.",["1"],[2,3],{values:["−2","−2","1","2","1"]}),
      step("Vertex 1 is now an endpoint, so its mark rises by one.",["1","2"],[0,1],{values:["−4","−1","2","2","1"]}),
      step("Each child shows its edge load. The root has zero balance.",["1"],[0],{metric:"Subtree sum",values:["0","2","2","2","1"]}),
    ],
  },
  "incremental-apsp":{
    labels:four,points:diamond,directed:true,metric:"Cost from 0",
    edges:[["0","1",2],["1","3",7],["0","2",6],["2","3",2],["1","2",1]],
    frames:[
      step("The lower route wins before the opening.",["3"],[2,3],{count:4,values:["0","2","6","8"]}),
      step("The new road lowers the cost to 2 from six to three.",["2"],[0,4],{values:["0","2","3","8"]}),
      step("Append the old suffix to the new prefix. Compare with eight.",["2","3"],[3],{values:["0","2","3","8"]}),
      step("Five beats eight. Both ends of the trip are outside the new road.",["3"],[0,4,3],{values:["0","2","3","5"]}),
    ],
  },
  "tree-distance-pairs":{
    labels:["0","1","2","3","4"],points:[[132,100],[39,38],[39,162],[218,100],[303,100]],metric:"Pairs counted here",
    edges:[["0","1"],["0","2"],["0","3"],["3","4"]],
    frames:[
      step("Root at 0. We want paths of exactly two roads.",["0"],[],{values:["0","0","0","0","0"]}),
      step("Joining the left leaves counts the pair 1 and 2.",["1","2"],[0,1],{values:["1","0","0","0","0"]}),
      step("The new branch brings one town at depth one and one at depth two.",["3","4"],[2,3],{values:["1","0","0","0","0"]}),
      step("All four pairs have their meeting point at the root.",["0"],[0,1,2,3],{values:["4","0","0","0","0"]}),
    ],
  },
  "forbidden-turns":{
    labels:four,points:diamond,directed:true,metric:"Arrival on shown walk",dashedLabel:"blocked from 0",
    edges:[["0","1"],["0","2"],["2","1"],["1","3"]],
    frames:[
      step("Start without a previous town. Only the turn 0 → 1 → 3 is banned.",["0"],[],{values:["0","·","·","·"]}),
      step("Arriving from 0 blocks the exit from 1 to 3.",["1","2"],[0,1],{values:["0","1","1","·"],rejected:[3]}),
      step("Arrive at 1 via 2 instead. The exit is open again.",["1"],[1,2],{values:["0","2","1","·"]}),
      step("The longer approach reaches the goal in three moves.",["3"],[1,2,3],{values:["0","2","1","3"]}),
    ],
  },
  "complement-bfs":{
    labels:four,points:[[57,38],[283,162],[283,38],[57,162]],metric:"Distance",dashedLabel:"closed",
    edges:[["0","1"],["0","3"],["2","3"],["0","2"],["2","1"],["1","3"]],
    frames:[
      step("Three dashed closures leave only the solid route available.",["0"],[],{values:["0","·","·","·"],rejected:[0,1,2]}),
      step("Town 2 is the only open neighbor of 0.",["2"],[3],{values:["0","·","1","·"],rejected:[0,1,2]}),
      step("Town 1 was closed from 0 but is open from 2.",["1"],[4],{values:["0","2","1","·"],rejected:[0,1,2]}),
      step("The bottom road finally reaches 3 in three moves.",["3"],[3,4,5],{values:["0","2","1","3"],rejected:[0,1,2]}),
    ],
  },
  "tree-eccentricities":{
    labels:["0","1","2","3","4"],points:[[36,100],[121,100],[207,100],[300,38],[300,162]],metric:"Distance from 0",
    edges:[["0","1"],["1","2"],["2","3"],["2","4"]],
    frames:[
      step("Both tips are three roads away. Choose 3 to break the tie.",["3","4"],[0,1,2],{values:["0","1","2","3","3"]}),
      step("From 3 the opposite endpoint is 0. Town 4 is two roads away.",["0","3"],[2,1,0],{metric:"Distance from 3",values:["3","2","1","0","2"]}),
      step("From 0 it takes three roads to reach 4. Compare its previous two.",["4"],[0,1,3],{values:["0","1","2","3","3"]}),
      step("The two middle vertices share the smallest worst distance.",["1","2"],[1],{metric:"Eccentricity",values:["3","2","2","3","3"]}),
    ],
  },
  "finite-route-count":{
    labels:["0","1","2","3","4","5"],points:[[36,100],[122,35],[208,100],[125,165],[231,165],[304,100]],directed:true,metric:"Ways",
    edges:[["0","1"],["1","2"],["0","2"],["2","5"],["0","3"],["3","4"],["4","3"]],
    frames:[
      step("All towns are reachable, including the loop below.",["3","4"],[4,5,6],{metric:"From 0",values:["Y","Y","Y","Y","Y","Y"]}),
      step("Search backward from 5. The loop fails this second test.",["0","1","2","5"],[0,1,2,3],{reverse:true,metric:"To 5",values:["Y","Y","Y","N","N","Y"],rejected:[4,5,6]}),
      step("Two prefixes reach town 2. The dashed loop stays outside the count.",["2"],[0,1,2],{values:["1","1","2","—","—","·"],rejected:[4,5,6]}),
      step("Both arrivals continue over the last road. The count is finite.",["5"],[3],{values:["1","1","2","—","—","2"],rejected:[4,5,6]}),
    ],
  },
  "subdivided-roads":{
    labels:three,points:[[170,36],[43,155],[297,155]],metric:"Distance",
    edges:[["0","1",1],["0","2",0],["1","2",3]],
    frames:[
      step("Edge labels count stops. Each road takes one more move than its label.",["0"],[],{values:["0","·","·"]}),
      step("All three towns and the single stop on the left are reachable.",["1","2"],[0,1],{values:["0","2","1"]}),
      step("The bottom road can be explored from both ends. Compare the remaining moves.",["1","2"],[2],{metric:"Moves left",values:["4","2","3"]}),
      step("All three bottom stops fit. The original distances are shown again.",["0","1","2"],[0,1,2],{values:["0","2","1"]}),
    ],
  },
  "alternating-vertex-cover":{
    labels:["L0","L1","L2","R0","R1"],points:[[62,35],[62,100],[62,165],[275,61],[275,159]],directed:true,
    edges:[["R0","L0"],["L1","R0"],["L2","R0"],["R1","L2"]],
    frames:[
      step("Leftward arrows mark the matching. Start at free vertex L1.",["L1"],[]),
      step("Follow the unmatched edge to R0. Only one arrow leaves R0.",["L1","R0"],[1]),
      step("The reached vertices are L1, R0 and L0. No other arrow leads out.",["L1","R0","L0"],[1,0]),
      step("The selected endpoints L2 and R0 cover every link.",["L2","R0"],[0,1,2,3]),
    ],
  },
  "shortest-route-edges":{
    labels:four,points:diamond,directed:true,metric:"Cost from 0",
    edges:[["0","1",1],["1","3",3],["0","2",2],["2","3",2],["1","2",2]],
    frames:[
      step("Start at 0. Compare the two branches and the cross road.",["0"],[],{values:["0","·","·","·"]}),
      step("Both outer branches reach town 3 at cost four.",["3"],[0,1,2,3],{values:["0","1","2","4"]}),
      step("Reverse every road to price the remaining trip to 3.",["2"],[3],{reverse:true,metric:"Cost to 3",values:["4","3","2","0"]}),
      step("Restore the roads. Only the dashed cross road misses the optimum.",["0","3"],[0,1,2,3],{values:["0","1","2","4"],rejected:[4]}),
    ],
  },
  "color-path-score":{
    labels:["0","1","2","3","4"],points:[[35,100],[123,38],[123,162],[215,100],[305,100]],directed:true,metric:"Count of a",
    edges:[["0","1"],["0","2"],["1","3"],["2","3"],["3","4"]],
    frames:[
      step("Colors in order are a, b, a, c, a. Start at the only source.",["0"],[],{values:["1","·","·","·","·"]}),
      step("Through b at 1 we keep one a. Through a at 2 we reach two.",["1","2"],[0,1],{values:["1","1","2","·","·"]}),
      step("The c at 3 inherits the stronger branch. Vertex 4 is a.",["3"],[3],{values:["1","1","2","2","·"]}),
      step("The winning path spells aaca. Its a count reaches three.",["0","2","3","4"],[1,3,4],{values:["1","1","2","2","3"]}),
    ],
  },
  "safest-crossing":{
    labels:["0","1","2","3","4"],points:[[38,123],[169,100],[169,166],[169,34],[302,123]],metric:"Clearance",
    edges:[["0","1"],["1","4"],["0","2"],["2","4"],["1","3"]],
    frames:[
      step("BFS spreads from the hazard at 3 to its neighbor 1.",["3","1"],[4],{values:["·","1","·","0","·"]}),
      step("Town 2 is three roads from danger. Both endpoints are two away.",["2"],[0,1,2,3],{values:["2","1","3","0","2"]}),
      step("Town 0 starts with a score of two. The lower branch keeps both points.",["1","2"],[0,2],{metric:"Route score",values:["2","1","2","·","·"]}),
      step("The lower route keeps a minimum clearance of two.",["0","2","4"],[2,3],{metric:"Route score",values:["2","1","2","·","2"]}),
    ],
  },
  "directed-tree-roots":{
    dashedLabel:"needs reversal",
    labels:four,points:[[39,100],[153,100],[287,39],[287,161]],directed:true,metric:"Reversals",
    edges:[["0","1"],["2","1"],["1","3"]],
    frames:[
      step("From town 0, only the dashed arrow needs to flip.",["0"],[0,2],{values:["1","·","·","·"],rejected:[1]}),
      step("Start at 1. Both incoming roads now need to turn around.",["1"],[2],{values:["1","2","·","·"],rejected:[0,1]}),
      step("Start at 2. Its road to 1 already works.",["2"],[1,2],{values:["1","2","1","·"],rejected:[0]}),
      step("From 3 every arrow needs reversing. Read all four totals in vertex order.",["3"],[],{values:["1","2","1","3"],rejected:[0,1,2]}),
    ],
  },
  "k-core-peeling":{
    labels:["0","1","2","3","4"],points:[[39,39],[39,161],[136,100],[220,100],[303,100]],metric:"Degree",
    edges:[["0","1"],["1","2"],["2","0"],["2","3"],["3","4"]],
    frames:[
      step("Only the leaf at 4 starts below two neighbors.",["4"],[4],{values:["2","2","3","2","1"]}),
      step("Losing 4 sends 3 below the threshold. It leaves next.",["3"],[3],{values:["2","2","3","1","—"],rejected:[4]}),
      step("Vertex 2 loses a neighbor but still meets the threshold.",["2"],[1,2],{values:["2","2","2","—","—"],rejected:[3,4]}),
      step("The highlighted triangle is the entire 2-core.",["0","1","2"],[0,1,2],{values:["2","2","2","—","—"],rejected:[3,4]}),
    ],
  },
  "bus-transfers":{
    labels:four,points:[[38,100],[146,100],[290,38],[290,162]],metric:"Buses",
    edges:[["0","1",4],["1","2",7],["1","3",7],["2","3",7]],
    frames:[
      step("Each vertex is a bus line. An edge names a shared stop.",["0"],[],{values:["1","·","·","·"]}),
      step("Transfer at stop 4. Line 1 needs a second boarding.",["1"],[0],{values:["1","2","·","·"]}),
      step("At stop 7 we discover two lines in the same BFS layer.",["2","3"],[1,2],{values:["1","2","3","3"]}),
      step("Line 3 serves the goal. The winning route uses three buses.",["0","1","3"],[0,2],{values:["1","2","3","3"]}),
    ],
  },
  "route-before-deadline":{
    labels:four,points:diamond,directed:true,metric:"Best fee",
    edges:[["0","1",6],["0","2",1],["2","1",1],["1","3",1],["2","3",9]],
    frames:[
      step("Arrows show fees. Start with four minutes available.",["0"],[],{values:["0","∞","∞","∞"]}),
      step("By minute 2 the fast arrival at 1 and the cheap arrival at 2 are both available.",["1","2"],[0,1],{values:["0","6","1","∞"]}),
      step("By minute 3 the fast path has delivered for 7. A cheaper arrival at 1 is now possible.",["1","3"],[2,3],{values:["0","2","1","7"]}),
      step("The later arrival at 1 misses the deadline. Trace the earlier route that costs 7.",["0","1","3"],[0,3],{values:["0","2","1","7"]}),
    ],
  },
  "two-way-bridges":{
    labels:four,points:tail,edges:[["0","1"],["1","2"],["2","0"],["2","3"]],
    frames:[
      step("All four roads start open in both directions.",["0"],[],{oneWay:[]}),
      step("Follow 0 to 1. Turn this tree edge away from the root.",["0","1"],[0],{oneWay:[0]}),
      step("Continue to 2. Look for a return route to 0.",["1","2"],[1],{oneWay:[0,1]}),
      step("Close the cycle by pointing the third road back to 0.",["2","0"],[2],{oneWay:[0,1,2]}),
      step("Road 2–3 is a bridge. It must remain open both ways.",["2","3"],[3],{oneWay:[0,1,2]}),
    ],
  },
  "unique-spanning-tree":{
    labels:four,points:square,edges:[["0","1",1],["1","2",2],["2","3",3],["0","3",3],["0","2",6]],
    frames:[
      step("The cheapest two roads leave vertex 3 outside.",["0","1","2"],[0,1]),
      step("The first tree reaches 3 along the bottom edge.",["3"],[0,1,2]),
      step("Omit 2–3 for this trial. Find another way into 3.",["3"],[0,1],{rejected:[2]}),
      step("A different set of edges achieves the same price.",["0","3"],[0,1,3],{rejected:[2]}),
    ],
  },
  "visit-every-station":{
    labels:four,points:[[35,102],[165,102],[294,36],[294,164]],metric:"Visited",
    edges:[["0","1"],["1","2"],["1","3"]],
    frames:[
      step("Start at 0. A 1 means the station has already been visited on this walk.",["0"],[],{values:["1","0","0","0"]}),
      step("Travel to the central station 1.",["1"],[0],{values:["1","1","0","0"]}),
      step("Follow one shortest branch to 2. The other leaf still needs a visit.",["2"],[1],{values:["1","1","1","0"]}),
      step("Return to the hub with an extra station in the visited set.",["1"],[1],{values:["1","1","1","0"]}),
      step("Finish at 3 after four crossings. Every station is marked.",["3"],[2],{values:["1","1","1","1"]}),
    ],
  },
  "reverse-road-route":{
    labels:four,points:diamond,directed:true,metric:"Flips",
    edges:[["0","1",0],["3","1",0],["2","0",0],["3","2",0],["1","0",1],["1","3",1],["0","2",1],["2","3",1]],
    frames:[
      step("Each input arrow is free. The opposite arrow costs one reversal.",["0"],[],{values:["0","∞","∞","∞"]}),
      step("Going to 1 is free. Reaching 2 requires a reversal.",["0"],[0,6],{values:["0","0","1","∞"]}),
      step("Use the paid direction from 1 to 3 to reach the target.",["1"],[5],{values:["0","0","1","1"]}),
      step("The two roads through 2 would both need flipping. Keep the route through 1.",["3"],[0,5],{values:["0","0","1","1"]}),
    ],
  },
  "undirected-girth":{
    labels:four,points:[[34,101],[124,101],[275,36],[275,164]],metric:"Distance",
    edges:[["0","1"],["1","2"],["1","3"],["2","3"]],
    frames:[
      step("Search from vertex 0. Its only neighbor is 1.",["0","1"],[0],{values:["0","1","·","·"]}),
      step("Both branches share the first edge. The closed walk has length 5.",["2","3"],[0,1,2,3],{values:["0","1","2","2"]}),
      step("Restart at 1. Vertices 2 and 3 now lie one step away.",["1"],[0,1,2],{values:["1","0","1","1"]}),
      step("The three highlighted edges form a shortest cycle.",["1","2","3"],[1,3,2],{values:["1","0","1","1"]}),
    ],
  },
  "dag-path-cover":{
    labels:four,points:[[50,40],[50,160],[290,160],[290,40]],directed:true,
    edges:[["0","2"],["0","3"],["1","2"]],
    frames:[
      step("All four tasks begin as separate paths.",four,[]),
      step("Task 0 takes the only destination available to 1.",["0","2"],[0]),
      step("Reassign 0 to 3. The dashed link has been released.",["0","3"],[1],{rejected:[0]}),
      step("Task 1 takes 2. The highlighted paths cover all four tasks.",["1","2"],[1,2]),
    ],
  },
  "keys-and-doors":{
    labels:four,points:[[34,114],[154,114],[207,35],[302,152]],metric:"Steps without key",
    edges:[["0","1"],["1","2"],["1","3","K"]],
    frames:[
      step("Start without the key. K marks the locked corridor.",["0"],[],{values:["0","·","·","·"],rejected:[2]}),
      step("At room 1 the locked door blocks the direct exit.",["1"],[0],{values:["0","1","·","·"],rejected:[2]}),
      step("Collect the key at 2. Labels now show visits with the key.",["2"],[1],{metric:"Steps with key",values:["·","·","2","·"]}),
      step("Revisit 1 with the key. This is a new BFS state.",["1"],[1],{metric:"Steps with key",values:["·","3","2","·"]}),
      step("Both 0 and the exit are reachable in four steps with the key.",["3"],[2],{metric:"Steps with key",values:["4","3","2","4"]}),
    ],
  },
  "shared-delivery-route":{
    labels:four,points:[[36,35],[36,165],[157,100],[305,100]],directed:true,metric:"Cost",
    edges:[["0","2",3],["1","2",2],["2","3",4],["0","3",6],["1","3",7]],
    frames:[
      step("Minimum cost from depot 0 to each vertex.",["0"],[0,3],{metric:"Cost from 0",values:["0","∞","3","6"]}),
      step("From depot 1 the two-edge route to 3 beats the direct road.",["1"],[1,2],{metric:"Cost from 1",values:["∞","0","2","6"]}),
      step("Reverse all arrows and start at 3 to price the shared tail.",["3"],[3,2,1],{reverse:true,metric:"Cost to 3",values:["6","6","4","0"]}),
      step("Compare total costs for meeting at 2 or 3. A dash means the depots cannot both get there.",["2"],[0,1,2],{metric:"Trip total",values:["—","—","9","12"]}),
    ],
  },
  "graph-dominators":{
    labels:["0","1","2","3","4"],points:[[34,100],[119,36],[119,164],[206,100],[305,100]],directed:true,metric:"Candidates",
    edges:[["0","1"],["0","2"],["1","3"],["2","3"],["3","4"],["4","3"]],
    frames:[
      step("Only the entry starts with a known set. Counts show possible dominators.",["0"],[],{values:["1","5","5","5","5"]}),
      step("The two branches now have just two candidates each.",["1","2"],[0,1],{values:["1","2","2","5","5"]}),
      step("The intersection at 3 rules out both optional branches.",["3"],[2,3,5],{values:["1","2","2","2","5"]}),
      step("Every route to 4 goes through 0, 3 and 4.",["0","3","4"],[4],{values:["1","2","2","2","3"]}),
    ],
  },
  "reverse-edge-deletions":{
    labels:four,points:tail,metric:"Group",
    edges:[["0","1"],["1","2"],["2","3"],["2","0"]],
    frames:[
      step("One road survives. Group labels use the smallest vertex in each group.",["0","1"],[0],{count:1,values:["0","0","2","3"]}),
      step("Join 2 to the group containing 0 and 1.",["1","2"],[1],{count:2,values:["0","0","0","3"]}),
      step("The bridge to 3 joins the last two groups.",["2","3"],[2],{count:3,values:["0","0","0","0"]}),
      step("The triangle closes without a change of group.",["2","0"],[3],{count:4,values:["0","0","0","0"]}),
    ],
  },
  "ticket-itinerary":{
    labels:three,points:triangle,directed:true,metric:"Unused exits",
    edges:[["0","1"],["0","2"],["2","0"]],
    frames:[
      step("City 0 has a choice of two exits.",["0"],[0,1],{values:["2","0","1"]}),
      step("The smallest destination has no exit.",["1"],[0],{values:["1","0","1"]}),
      step("Reserve 1 for the end and use both tickets on the return trip.",["0","2"],[1,2],{values:["0","0","0"]}),
      step("The loop comes first and the one-way ticket comes last.",["0","1"],[1,2,0],{values:["0","0","0"]}),
    ],
  },
  "timetable-route":{
    labels:four,points:diamond,directed:true,metric:"Arrival",
    edges:[["0","1",1],["1","3",5],["0","2",1],["2","3",4]],
    frames:[
      step("Edge labels show departure periods. Both trains leave at minute 0.",["0"],[0,2],{values:["0","3","4","∞"]}),
      step("From station 1, wait two minutes and then ride for two.",["1"],[1],{values:["0","3","4","7"]}),
      step("At station 2, catch the minute 4 departure immediately.",["2"],[3],{values:["0","3","4","5"]}),
      step("The route through 2 wins even though we reached station 1 first.",["3"],[2,3],{values:["0","3","4","5"]}),
    ],
  },
  "johnson-reweighting":{
    labels:four,points:diamond,directed:true,metric:"Potential",
    edges:[["0","1",4],["0","2",5],["1","2",-3],["1","3",6],["2","3",2]],
    frames:[
      step("The negative edge is highlighted. Start with zero potentials.",["1","2"],[2],{values:["0","0","0","0"]}),
      step("Bellman–Ford lowers the potentials at 2 and 3.",["2","3"],[2,4],{values:["0","0","-3","-1"]}),
      step("Read the new edge labels. Both highlighted edges now cost zero.",["1","2","3"],[2,4],{values:["0","0","-3","-1"],weights:[4,8,0,7,0]}),
      step("The highlighted route has reduced cost 4.",["3"],[0,2,4],{values:["0","0","-3","-1"],weights:[4,8,0,7,0]}),
      step("Original labels restored. The same route costs 3.",["0","3"],[0,2,4],{values:["0","0","-3","-1"]}),
    ],
  },
  "virtual-source-mst":{
    labels:["S","1","2","3"],points:[[170,34],[40,162],[170,162],[300,162]],
    edges:[["S","1",5],["S","2",4],["S","3",6],["1","2",1],["2","3",2]],
    frames:[
      step("Edges from S buy wells. Horizontal edges buy pipes.",["S"],[]),
      step("Town 2 joins first. Its well opens two new pipe offers.",["2"],[1]),
      step("Supply 1 through 2. Its own well would cost 5.",["1"],[1,3],{rejected:[0]}),
      step("One well and two pipes supply all three towns.",["3"],[1,3,4],{rejected:[0,2]}),
    ],
  },
  "discounted-route":{
    labels:four,points:diamond,directed:true,
    edges:[["0","1",4],["1","3",4],["0","2",1],["2","3",9]],
    frames:[
      step("At full price the upper route wins, 8 against 10.",["0","3"],[0,1]),
      step("Reverse every arrow to price the suffix from each vertex.",["3"],[1,3],{reverse:true}),
      step("Try halving a 4 on the upper route. The total falls to 6.",["1"],[0,1]),
      step("Halve the 9 on the lower route. The fare drops to 5.",["2","3"],[2,3]),
    ],
  },
  "parallel-build-schedule":{
    labels:four,points:diamond,directed:true,metric:"Earliest finish",
    edges:[["0","1"],["0","2"],["1","3"],["2","3"]],
    frames:[
      step("Start the shared task at time zero.",["0"],[],{values:["2","–","–","–"]}),
      step("The two modules can run at the same time.",["1","2"],[0,1],{values:["2","7","5","–"]}),
      step("Packaging must wait for both incoming arrows.",["3"],[2,3],{values:["2","7","5","–"]}),
      step("Follow the longer chain to find the total time.",["3"],[0,2],{values:["2","7","5","9"]}),
    ],
  },
  "second-distinct-walk":{
    labels:four, points:diamond, directed:true, metric:"Last accepted cost",
    edges:[["0","1",2],["0","2",1],["2","1",1],["1","3",2],["2","3",5]],
    frames:[
      step("Leave 0 with two candidate fares.",["0"],[0,1],{values:["0","–","–","–"]}),
      step("At 2, add 1 to each outgoing edge cost.",["2"],[2,4],{values:["0","–","1","–"]}),
      step("Both highlighted routes reach 1 at price 2. Expand that price once.",["1"],[0,1,2],{values:["0","2","1","–"]}),
      step("The first fare to 3 is 4. Keep looking.",["3"],[0,3],{values:["0","2","1","4"]}),
      step("The lower branch supplies the second distinct fare.",["3"],[1,4],{values:["0","2","1","6"]}),
    ],
  },
  "safe-workflow-states":{
    labels:["0","1","2","3","4"], points:pairedBranches, directed:true, metric:"Pending exits",
    edges:[["0","1"],["1","2",undefined,"both"],["0","3"],["3","4"]],
    frames:[
      step("Only 4 has no outgoing edges. It is safe immediately.",["4"],[],{values:["2","1","1","1","0"]}),
      step("The sole exit from 3 leads to 4. Put 3 in the queue.",["3"],[3],{values:["2","1","1","0","0"]}),
      step("Remove 0 → 3 from the pending exits. Vertex 0 still depends on 1.",["0"],[2],{values:["1","1","1","0","0"]}),
      step("Only 3 and 4 are safe. The upper branch can run forever.",["3","4"],[3],{rejected:[0,1],values:["1","1","1","0","0"]}),
    ],
  },
  "alternating-color-route":{
    labels:four, points:diamond, directed:true,
    edges:[["0","1",0],["0","2",0],["2","1",1],["1","3",0]],
    frames:[
      step("The edge labels are colors. The first edge may have either color.",["0"],[]),
      step("Both arrivals use color 0. The direct move from 1 to 3 repeats that color.",["1","2"],[0,1],{rejected:[3]}),
      step("Via 2 we enter 1 on color 1. This is a new state at the same vertex.",["1"],[1,2]),
      step("Colors 0, 1, 0 alternate. The shortest valid walk takes three edges.",["3"],[1,2,3]),
    ],
  },
  "graph-representations":{
    labels:three, points:triangle, edges:[["0","2"],["0","1"]],
    frames:[
      step("Two roads share vertex 0.",["0"],[0,1]),
      step("Follow each road in both directions.",three,[0,1]),
      step("Row 0 marks columns 1 and 2.",["0"],[0,1]),
      step("Rows 1 and 2 each mark only column 0.",["1","2"],[0,1]),
    ],
  },
  "breadth-first-search":{
    labels:["1","2","3","4","5"], points:fork, edges:[["1","2"],["1","3"],["2","4"],["3","5"],["4","5"]],
    metric:"Distance", frames:[
      step("Start at vertex 1.",["1"],[],{values:["0","∞","∞","∞","∞"]}),
      step("Enqueue both neighbors in layer 1.",["2","3"],[0,1],{values:["0","1","1","∞","∞"]}),
      step("Both final vertices are two hops away.",["4","5"],[2,3],{values:["0","1","1","2","2"]}),
    ],
  },
  "disjoint-set-union":{
    labels:four, points:[[60,40],[280,40],[60,160],[280,160]], edges:[["0","2"],["1","3"],["2","3"]], metric:"Group",
    frames:[
      step("Four separate sets.",four,[],{count:0,values:["A","B","C","D"]}),
      step("0 and 2 now belong to A.",["0","2"],[0],{count:1,values:["A","B","A","D"]}),
      step("1 and 3 form a second pair.",["1","3"],[1],{count:2,values:["A","B","A","B"]}),
      step("The last union connects both pairs.",four,[0,1,2],{values:["A","A","A","A"]}),
    ],
  },
  "dijkstra-shortest-path":{
    labels:["A","B","C","D"], points:diamond, directed:true, metric:"Distance",
    edges:[["A","B",6],["A","C",2],["C","B",1],["C","D",8],["B","D",2]],
    frames:[
      step("Only the source has a finite distance.",["A"],[],{values:["0","∞","∞","∞"]}),
      step("A offers 6 to B and 2 to C.",["A"],[0,1],{values:["0","6","2","∞"]}),
      step("Via C, 2 + 1 beats 6 at B.",["C"],[2,3],{values:["0","3","2","10"]}),
      step("Via B, 3 + 2 beats 10 at D.",["B"],[4],{values:["0","3","2","5"]}),
      step("Shortest route A → C → B → D.",["D"],[1,2,4],{values:["0","3","2","5"]}),
    ],
  },
  "dfs-connected-components":{
    labels:["0","1","2","3","4"], points:[[42,46],[164,46],[103,155],[284,46],[284,155]],
    edges:[["0","2"],["2","1"],["3","4"]],
    frames:[
      step("Begin the scan at 0.",["0"],[]),
      step("A single traversal marks 0, 2 and 1.",["0","2","1"],[0,1]),
      step("Both scanned vertices were already visited.",["1","2"],[0,1]),
      step("3 and 4 belong to a separate component.",["3","4"],[2]),
    ],
  },
  "topological-sorting":{
    labels:four, points:[[46,42],[46,158],[170,100],[290,100]], directed:true, metric:"Indegree",
    edges:[["1","2"],["0","2"],["2","3"]],
    frames:[
      step("Two tasks have no prerequisites.",["0","1"],[],{values:["0","0","2","1"]}),
      step("Remove the dependency from 0.",["0"],[1],{values:["–","0","1","1"]}),
      step("1 frees 2, then 2 frees 3.",["1","2"],[0,2],{values:["–","–","–","0"]}),
      step("3 completes the ordering.",["3"],[],{values:["–","–","–","–"]}),
    ],
  },
  "bipartite-graphs":{
    labels:three, points:triangle, edges:[["0","1"],["1","2"],["2","0"]], metric:"Color",
    frames:[
      step("Try splitting the triangle into two groups.",[],[],{values:["?","?","?"]}),
      step("Assign blue (B) to vertex 0.",["0"],[],{values:["B","?","?"]}),
      step("Both neighbors must be gold (G).",["1","2"],[0,2],{values:["B","G","G"]}),
      step("The dashed edge joins two gold vertices.",["1","2"],[],{values:["B","G","G"],rejected:[1]}),
    ],
  },
  "bellman-ford":{
    labels:three, points:triangle, directed:true, metric:"Distance", edges:[["1","2",-4],["0","1",3],["0","2",5]],
    frames:[
      step("The first edge starts at an unreachable vertex.",["0"],[],{values:["0","∞","∞"]}),
      step("Direct edges reach 1 and 2.",["1","2"],[1,2],{values:["0","3","5"]}),
      step("The negative edge lowers the cost to −1.",["2"],[0],{values:["0","3","−1"]}),
      step("A further sweep keeps the same shortest path.",["2"],[1,0],{values:["0","3","−1"]}),
    ],
  },
  "floyd-warshall":{
    labels:three, points:triangle, directed:true, metric:"Cost from 0", edges:[["0","1",4],["1","2",-2],["0","2",7]],
    frames:[
      step("Watch row 0 of the distance matrix.",["0","2"],[2],{values:["0","4","7"]}),
      step("Using 0 as a stop changes nothing.",["0"],[],{values:["0","4","7"]}),
      step("The route through 1 costs only 4 − 2.",["1"],[0,1],{values:["0","4","2"]}),
      step("2 has no outgoing edge to extend the path.",["2"],[0,1],{values:["0","4","2"]}),
    ],
  },
  "zero-one-bfs":{
    labels:three, points:triangle, directed:true, metric:"Distance", edges:[["0","1",1],["0","2",0],["2","1",0]],
    frames:[
      step("Start at 0 with no cost.",["0"],[],{values:["0","∞","∞"]}),
      step("The free edge puts 2 first in the deque.",["2"],[1],{values:["0","1","0"]}),
      step("Taking the second free edge improves 1.",["1"],[2],{values:["0","0","0"]}),
      step("Two free hops beat the direct paid edge.",["1"],[1,2],{values:["0","0","0"]}),
    ],
  },
  "kruskal-spanning-tree":{
    labels:three, points:triangle, edges:[["0","1",3],["1","2",1],["0","2",2]],
    frames:[
      step("Compare edge weights before merging.",[],[]),
      step("The lightest edge costs 1.",["1","2"],[1]),
      step("The tree now costs 1 + 2.",["0"],[1,2]),
      step("The dashed edge would close a cycle.",[],[1,2],{rejected:[0]}),
    ],
  },
  "strongly-connected-components":{
    labels:four, points:line, directed:true, edges:[["0","1",undefined,"both"],["1","2"],["2","3",undefined,"both"]],
    frames:[
      step("Only the middle edge is one-way.",["1","2"],[1]),
      step("DFS exits 3 first and 0 last.",["3","0"],[0,1,2]),
      step("Reverse the arrows. From 0, stop at 1.",["0","1"],[0],{reverse:true}),
      step("The second component contains 2 and 3.",["2","3"],[2],{reverse:true}),
    ],
  },
  "bridges-articulation-points":{
    labels:four, points:tail, edges:[["0","1"],["1","2"],["2","0"],["1","3"]],
    frames:[
      step("Only one road enters the tail.",["3"],[3]),
      step("A cycle offers a second route.",["0","1","2"],[0,1,2]),
      step("Removing the dashed bridge isolates 3.",["3"],[],{rejected:[3]}),
      step("Removing vertex 1 also cuts off 3.",["1"],[2],{rejected:[0,1,3]}),
    ],
  },
  "prim-spanning-tree":{
    labels:three, points:triangle, edges:[["0","1",5],["0","2",4],["1","2",1]], metric:"Key",
    frames:[
      step("The starting vertex costs zero to add.",["0"],[],{values:["0","∞","∞"]}),
      step("The cheaper crossing edge reaches 2.",["0"],[1],{values:["0","5","4"]}),
      step("2 offers a cheaper edge to 1.",["2"],[1,2],{values:["0","1","4"]}),
      step("Two edges connect all vertices for 5.",["1"],[1,2],{values:["0","1","4"]}),
    ],
  },
  "eulerian-trails":{
    labels:four, points:tail, edges:[["0","1"],["1","2"],["2","0"],["1","3"]], metric:"Degree",
    frames:[
      step("Count incident roads.",[],[],{values:["2","3","2","1"]}),
      step("All roads form a single component.",four,[0,1,2,3],{values:["2","3","2","1"]}),
      step("Odd degrees determine the endpoints.",["1","3"],[],{values:["2","3","2","1"]}),
      step("Use each road once, from 3 to 1.",["3","1"],[3,0,2,1],{values:["2","3","2","1"]}),
    ],
  },
  "max-flow-min-cut":{
    labels:["s","a","b","t"], points:diamond, directed:true, edges:[["s","a",3],["s","b",2],["a","t",2],["b","t",4]],
    frames:[
      step("Edge labels show capacity. Flow starts at 0.",["s"],[]),
      step("The upper path carries 2 units.",["a"],[0,2]),
      step("The lower path adds 2 more units.",["b"],[1,3]),
      step("The cut crosses two saturated edges of capacity 2.",["s","a"],[1,2]),
    ],
  },
  "bipartite-matching":{
    labels:["A","B","X","Y"], points:[[55,39],[55,161],[285,39],[285,161]], edges:[["A","X"],["A","Y"],["B","X"]],
    frames:[
      step("B has only one possible partner.",["B"],[]),
      step("A takes X first.",["A","X"],[0]),
      step("B needs X. Can A move?",["B","X"],[0],{rejected:[2]}),
      step("Reroute A to Y and give X to B.",["Y","X"],[1,2]),
    ],
  },
  "undirected-cycle-detection":{
    labels:three, points:triangle, edges:[["0","1"],["1","2"],["0","2"]],
    frames:[
      step("The first edge joins separate vertices.",["0","1"],[0],{count:1}),
      step("All vertices now share a root.",["2"],[0,1],{count:2}),
      step("The final endpoints were already connected.",["0","2"],[0,1],{rejected:[2]}),
      step("Edge index 2 is the first cycle closer.",three,[0,1],{rejected:[2]}),
    ],
  },
  "counting-unweighted-shortest-paths":{
    labels:["0","1","2","3","4"], points:[[33,100],[123,37],[123,163],[215,100],[306,100]], directed:true, metric:"Paths",
    edges:[["0","1"],["0","2"],["1","3"],["2","3"],["3","4"]],
    frames:[
      step("The empty path counts once.",["0"],[],{values:["1","0","0","0","0"]}),
      step("Each neighbor inherits one path.",["1","2"],[0,1],{values:["1","1","1","0","0"]}),
      step("Equal distances let us add both counts.",["3"],[2,3],{values:["1","1","1","2","0"]}),
      step("Both paths continue along the final edge.",["4"],[4],{values:["1","1","1","2","2"]}),
    ],
  },
  "functional-graphs-tails-and-cycles":{
    labels:["0","1","2","3","4"], points:[[38,40],[126,100],[215,100],[303,100],[38,160]], directed:true,
    edges:[["0","1"],["1","2"],["2","3",undefined,"both"],["4","1"]], metric:"Distinct visits",
    frames:[
      step("0 and 4 have no predecessors.",["0","4"],[],{values:["?","?","?","?","?"]}),
      step("Peel the tails to expose the cycle.",["1"],[0,3,1],{values:["?","?","?","?","?"]}),
      step("The two cycle vertices each visit two nodes.",["2","3"],[2],{values:["?","?","2","2","?"]}),
      step("Each restored predecessor adds one visit.",["0","1","4"],[0,1,3],{values:["4","3","2","2","4"]}),
    ],
  },
  "bottleneck-path-threshold-connectivity":{
    labels:four, points:diamond, edges:[["0","1",4],["1","3",4],["0","3",7],["0","2",2],["2","3",9]],
    frames:[
      step("Find the smallest difficulty that connects 0 to 3.",["0","3"],[]),
      step("Difficulty 2 only connects 0 and 2.",["0","2"],[3]),
      step("At 4 the upper path reaches 3.",["0","3"],[0,1,3]),
    ],
  },
  "difference-constraints":{
    labels:["1","2","3"], points:triangle, directed:true, edges:[["1","2",-2],["2","3",4],["3","1",-3]],
    frames:[
      step("Edge weights bound how much x may increase.",["2"],[0],{count:2}),
      step("The new edge forces x₁ down again.",["1"],[2]),
      step("The dashed cycle has negative total weight.",["1","2","3"],[],{rejected:[0,1,2]}),
    ],
  },
  "two-sat-implication-graphs":{
    labels:["A","B","¬A","¬B"], points:square, directed:true, edges:[["¬A","B"],["¬B","A"],["A","B"],["¬B","¬A"],["B","¬B"]],
    frames:[
      step("One clause creates two implications.",["¬A","¬B"],[0,1],{count:2}),
      step("Either value of A forces B.",["B"],[0,2],{count:4}),
      step("B → ¬B → A → B forces a contradiction.",["B","¬B"],[],{rejected:[4,1,2]}),
    ],
  },
  "dag-transitive-reduction":{
    labels:["1","2","3","4"], points:square, directed:true, edges:[["1","2"],["2","3"],["3","4"],["1","4"]],
    frames:[
      step("Test whether the direct edge is necessary.",["1","4"],[3]),
      step("1 can already reach 3 via 2.",["2"],[0,1]),
      step("The longer route reaches 4.",["3"],[0,1,2]),
      step("Drop the dashed shortcut without losing reachability.",["1","4"],[0,1,2],{rejected:[3]}),
    ],
  },
  "cheapest-directed-cycle-through-each-vertex":{
    labels:["1","2","3"], points:triangle, directed:true, edges:[["1","2",4],["2","1",6],["2","3",1],["3","1",2]],
    frames:[
      step("The direct round trip costs 4 + 6.",["1","2"],[0,1]),
      step("Return through 3 for just 1 + 2.",["3"],[2,3]),
      step("The full cycle costs 4 + 1 + 2.",["1","2","3"],[0,2,3]),
    ],
  },
  "exact-length-walks-with-min-plus":{
    labels:["1","2","3"], points:triangle, directed:true, edges:[["1","2",3],["2","3",4],["1","3",1]],
    frames:[
      step("The cheap shortcut uses just one move.",["1","3"],[2]),
      step("Join two one-edge walks at vertex 2.",["2"],[0,1]),
      step("Exactly two moves cost 7. The shortcut is ineligible.",["1","3"],[0,1],{rejected:[2]}),
    ],
  },
  "incremental-bipartiteness-with-parity-dsu":{
    labels:["1","2","3","4"], points:square, edges:[["1","2"],["2","3"],["3","4"],["4","1"],["1","3"]], metric:"Parity",
    frames:[
      step("Adjacent vertices need opposite parity.",["1","2"],[0],{count:1,values:["0","1","?","?"]}),
      step("After two hops the parity is equal.",["1","3"],[1],{count:2,values:["0","1","0","?"]}),
      step("The chain alternates across four vertices.",["4"],[2],{count:3,values:["0","1","0","1"]}),
      step("4–1 is valid. The dashed diagonal joins equal parities.",["1","3"],[3],{rejected:[4],values:["0","1","0","1"]}),
    ],
  },
  "minimum-seeds-with-scc-condensation":{
    labels:["1","2","3","4","5"], points:[[40,42],[149,42],[279,100],[149,158],[40,158]], directed:true,
    edges:[["1","2",undefined,"both"],["2","3"],["4","3"]],
    frames:[
      step("1 and 2 form a single component.",["1","2"],[0]),
      step("Only 3 receives edges from other components.",["3"],[1,2]),
      step("Start at 1, 4 and 5 to reach every vertex.",["1","4","5"],[0,1,2]),
    ],
  },
};
