export type IndexMode = "trie" | "segment";
export const indexExamples = {
  trie: { title:"Prefix trie", values:"", commands:"add:car, add:card, add:cat, has:ca, prefix:ca",
    guide:"Use add:word, has:word, or prefix:word with lowercase letters.",
    rules:["Start with an empty root.", "Follow the letters, creating missing nodes when inserting.", "Check a word’s end marker or read its prefix count."] },
  segment: { title:"Segment tree", values:"4, 8, -1, 7", commands:"min:0:4, set:2:9, min:0:3",
    guide:"Use set:index:value or min:left:right. The right endpoint is exclusive.",
    rules:["Build leaf values and parent minima.", "Change a leaf and recompute its ancestors.", "Combine the nodes that cover the requested range."] },
};
type Entry = {key:string; label:string; value:string};
type Frame = { entries:Entry[]; active:string[]; line:number; operations:number; message:string };

export function trieFrames(text: string): Frame[] {
  type Node = { count:number; end:boolean; children:Map<string,Node> };
  const create = ():Node => ({count:0,end:false,children:new Map()});
  const root = create();
  const frames:Frame[] = [];
  const commands = text.split(",").map(token => token.trim());
  if (!commands.length || commands.length > 12) throw new Error("Enter up to 12 trie commands.");
  let operations = 0;
  function record(line:number,message:string,active:string[] = []) {
    const entries:Entry[] = [];
    function collect(node:Node,prefix:string) {
      entries.push({ key:prefix, label:prefix || "Root", value:`${node.count}${node.end ? " · word" : ""}` });
      for (const [letter,child] of node.children) collect(child,prefix+letter);
    }
    collect(root,"");
    frames.push({entries,active,line,operations,message});
  }
  record(0,"The trie starts empty.");
  for (const command of commands) {
    const match = /^(add|has|prefix):([a-z]{1,10})$/.exec(command);
    if (!match) throw new Error("Use add, has, or prefix with one to ten lowercase letters.");
    const [,action,word] = match;
    let node = root, prefix = "";
    const path = [root];
    const active = [""];
    for (const letter of word) {
      operations++;
      if (!node.children.has(letter) && action === "add") node.children.set(letter,create());
      const next = node.children.get(letter);
      if (!next) break;
      node = next;
      prefix += letter;
      active.push(prefix);
      path.push(node);
    }
    if (action === "add" && !node.end) {
      node.end = true;
      for (const item of path) item.count++;
    }
    const message = action === "add" ? `Path for ${word} ends at a stored word.`
      : action === "prefix" ? `${prefix === word ? node.count : 0} words begin with ${word}.`
      : prefix === word && node.end ? `${word} is a stored word.` : `${word} is absent.`;
    record(action === "add" ? 1 : 2,message,active);
  }
  return frames;
}

export function segmentFrames(values:number[], text:string): Frame[] {
  const commands = text.split(",").map(token => token.trim());
  if (commands.length > 12) throw new Error("Enter up to 12 segment tree commands.");
  const frames:Frame[] = [];
  let size = 1;
  while (size < values.length) size *= 2;
  const tree = Array(2 * size).fill(Infinity) as number[];
  const ranges = Array(2 * size).fill("") as string[];
  for (let i=0;i<size;i++) {
    tree[size+i] = values[i] ?? Infinity;
    ranges[size+i] = `[${i}, ${i+1})`;
  }
  for (let i=size-1;i>0;i--) {
    tree[i] = Math.min(tree[2*i],tree[2*i+1]);
    ranges[i] = ranges[2*i].split(",")[0] + "," + ranges[2*i+1].split(",")[1];
  }
  let operations = 0;
  function record(line:number,message:string,visited:number[] = []) {
    const entries = tree.slice(1).map((value,index) => ({
      key:String(index+1), label:ranges[index+1], value:Number.isFinite(value) ? String(value) : "—",
    }));
    frames.push({entries,active:visited.map(String),line,operations,message});
  }
  record(0,"Leaves hold array values. Each parent stores the smaller child value.");
  for (const command of commands) {
    const match = /^(set|min):(\d{1,2}):(-?\d{1,3})$/.exec(command);
    if (!match) throw new Error("Use set:index:value or min:left:right.");
    const first = Number(match[2]), second = Number(match[3]);
    if (first >= values.length || (match[1] === "min" && (second <= first || second > values.length))) {
      throw new Error("Choose an index or a nonempty range inside the array.");
    }
    const visited:number[] = [];
    if (match[1] === "set") {
      let node = size + first;
      tree[node] = second;
      visited.push(node);
      for (node = Math.floor(node/2);node>0;node=Math.floor(node/2)) {
        tree[node] = Math.min(tree[2*node],tree[2*node+1]);
        visited.push(node);
      }
      operations += visited.length;
      record(1,`Set index ${first} to ${second} and update its ancestors.`,visited);
    } else {
      let min = Infinity;
      let left=size+first, right=size+second;
      while (left < right) {
        if (left%2) visited.push(left++);
        if (right%2) visited.push(--right);
        left = Math.floor(left/2);
        right = Math.floor(right/2);
      }
      for (const node of visited) min = Math.min(min,tree[node]);
      operations += visited.length;
      record(2,`Minimum in [${first}, ${second}) is ${min}.`,visited);
    }
  }
  return frames;
}
