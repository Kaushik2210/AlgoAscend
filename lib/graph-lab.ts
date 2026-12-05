type Edge = { u: number; v: number; weight: number };
type Graph = { size: number; source: number; edges: Edge[] };
type Mode = keyof typeof graphExperiments;
type Frame = {
  active: number | null; edge: number | null; order: number[]; frontier: number[];
  scores: (number | null)[]; selected: number[]; total: number; inspected: number;
  line: number; message: string;
};

export const graphExperiments = {
  bfs: {title:"Breadth-first search", code:["Queue the source", "Visit the first queued vertex", "Queue newly discovered neighbors", "Finish the traversal"]},
  dfs: {title:"Depth-first search", code:["Start at the source", "Visit the current vertex", "Recurse into an unseen neighbor", "Finish the traversal"]},
  shortest: {title:"Dijkstra shortest paths", code:["Set the source distance to zero", "Settle the closest unfinished vertex", "Relax each outgoing edge", "Finish the shortest paths"]},
  spanning: {title:"Kruskal minimum spanning forest", code:["Sort edges by weight", "Find the endpoints’ components", "Join different components", "Finish the forest"]},
};

export function parseLabGraph(vertices: string, input: string, start: string): Graph {
  if (!/^(?:10|[2-9])$/.test(vertices.trim())) throw new Error("Enter 2–10 vertices.");
  const size = Number(vertices), source = Number(start);
  if (!/^\d$/.test(start.trim()) || source >= size) throw new Error("Choose an existing vertex as the source.");
  const tokens = input.trim() ? input.split(",").map(token => token.trim()) : [];
  if (tokens.length > 24) throw new Error("Enter up to 24 edges.");
  const edges = tokens.map(token => {
    const match = /^(\d)-(\d):(\d{1,2})$/.exec(token);
    if (!match) throw new Error("Write each edge as 0-1:3, with a weight from 0 to 99.");
    const [u, v, weight] = match.slice(1).map(Number);
    if (u >= size || v >= size || u === v) throw new Error("Each edge must connect two distinct existing vertices.");
    return { u, v, weight };
  });
  return { size, source, edges };
}

export function graphLabFrames(mode: Mode, graph: Graph): Frame[] {
  const { size, source, edges } = graph;
  const adjacent: {vertex:number; edge:number}[][] = Array.from({length:size}, () => []);
  for (const [edge, {u,v}] of edges.entries()) {
    adjacent[u].push({vertex:v, edge});
    adjacent[v].push({vertex:u, edge});
  }
  adjacent.forEach(list => list.sort((a,b) => a.vertex - b.vertex));
  const frames: Frame[] = [];
  const order: number[] = [], frontier: number[] = [], selected: number[] = [];
  const scores: (number | null)[] = Array(size).fill(null);
  const seen = new Set<number>();
  let inspected = 0, total = 0;

  function snapshot(line: number, message: string, active: number | null = null, edge: number | null = null) {
    frames.push({ line, message, active, edge, inspected, total, scores:[...scores], order:[...order],
      frontier:[...frontier], selected:[...selected] });
  }

  if (mode === "spanning") {
    const root = Array.from({length:size}, (_, vertex) => vertex);
    const sorted = edges.map((item,index) => ({...item,index})).sort((a,b) => a.weight - b.weight);
    snapshot(0,"Every vertex starts in its own component.");
    for (const {u,v,weight,index} of sorted) {
      inspected++;
      if (root[u] === root[v]) {
        snapshot(1,`Skip ${u}—${v}. Its endpoints already belong to the same component.`, u, index);
        continue;
      }
      const from = root[v], to = root[u];
      for (let vertex = 0; vertex < size; vertex++) if (root[vertex] === from) root[vertex] = to;
      selected.push(index);
      total += weight;
      snapshot(2,`Keep ${u}—${v} with weight ${weight}. Total weight is ${total}.`, u, index);
    }
    snapshot(3,`Minimum spanning ${selected.length === size - 1 ? "tree" : "forest"} weight is ${total}.`);
    return frames;
  }

  scores[source] = 0;
  if (mode === "shortest") {
    snapshot(0,`Distance to source ${source} is zero.`,source);
    for (;;) {
      let u = -1, best = Infinity;
      for (let v = 0; v < size; v++) if (!seen.has(v) && scores[v] !== null && scores[v]! < best) {
        best = scores[v]!;
        u = v;
      }
      if (u < 0) break;
      seen.add(u);
      order.push(u);
      snapshot(1,`Settle vertex ${u} at distance ${best}.`,u);
      for (const {vertex:v, edge} of adjacent[u]) {
        inspected++;
        const candidate = best + edges[edge].weight;
        const improves = scores[v] === null || candidate < scores[v]!;
        if (improves) scores[v] = candidate;
        snapshot(2, improves ? `Update distance to ${v} to ${candidate}.` : `Keep the current distance to ${v}.`,u,edge);
      }
    }
    snapshot(3,"Vertices without a distance are unreachable from the source.");
    return frames;
  }

  frontier.push(source);
  seen.add(source);
  snapshot(0,`Start from vertex ${source}. Edges are considered in vertex order.`,source);
  if (mode === "dfs") {
    function visit(u: number) {
      order.push(u);
      snapshot(1,`Visit vertex ${u} and look for a deeper branch.`,u);
      for (const {vertex:v, edge} of adjacent[u]) {
        inspected++;
        if (seen.has(v)) {
          snapshot(2,`Vertex ${v} has already been discovered.`,u,edge);
          continue;
        }
        seen.add(v);
        scores[v] = scores[u]! + 1;
        frontier.push(v);
        snapshot(2,`Follow edge ${u}—${v}.`,u,edge);
        visit(v);
      }
      frontier.pop();
    }
    visit(source);
  } else while (frontier.length) {
    const u = frontier.shift()!;
    order.push(u);
    snapshot(1,`Visit vertex ${u} from the front of the queue.`,u);
    for (const {vertex:v, edge} of adjacent[u]) {
      inspected++;
      if (seen.has(v)) {
        snapshot(2,`Vertex ${v} has already been discovered.`,u,edge);
        continue;
      }
      seen.add(v);
      scores[v] = scores[u]! + 1;
      frontier.push(v);
      snapshot(2,`Queue vertex ${v} at distance ${scores[v]}.`,u,edge);
    }
  }
  snapshot(3,`Visit order: ${order.join(", ")}.`);
  return frames;
}
