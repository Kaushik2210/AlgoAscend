export const treeModes = {
  bst: { title:"Binary search tree", sample:"add:6, add:3, add:8, add:4, inorder, remove:6, preorder", lines:["Start empty", "Insert or remove by key", "Visit nodes in traversal order"] },
  avl: { title:"AVL tree", sample:"add:8, add:3, add:5, add:9, add:11, inorder", lines:["Start empty", "Insert by key and update heights", "Rotate to restore balance", "Visit nodes in traversal order"] },
  heap: { title:"Minimum heap", sample:"add:6, add:9, add:3, add:4, pop, pop", lines:["Start empty", "Insert and bubble the new key up", "Remove the root and sift the replacement down"] },
} as const;
export type TreeMode = keyof typeof treeModes;
type Node = { value:number; left:Node|null; right:Node|null; height:number };
type Command = { type:"add"|"remove"; value:number } | { type:"inorder"|"preorder"|"postorder"|"pop" };
type Frame = { levels:number[][]; branches:string[]; message:string; visited:number[]; active:number|null; operation:number; line:number };

export function parseTreeCommands(mode: TreeMode, text: string): Command[] {
  const tokens = text.split(",").map(token => token.trim());
  if (tokens.length > 20) throw new Error("Enter up to 20 commands.");
  return tokens.map(token => {
    if (mode === "heap" && token === "pop") return {type:token};
    if (mode !== "heap" && (token === "inorder" || token === "preorder" || token === "postorder")) return {type:token};
    const pair = /^(add|remove):(-?\d{1,3})$/.exec(token);
    if (pair && (pair[1] === "add" || mode === "bst")) return {type:pair[1] as "add"|"remove",value:Number(pair[2])};
    throw new Error("Use the commands shown for this structure, with keys from −999 to 999.");
  });
}

function height(node: Node | null) { return node?.height ?? 0; }
function update(node: Node) { node.height = 1 + Math.max(height(node.left), height(node.right)); }
function rotateLeft(node: Node) {
  const root = node.right!;
  node.right = root.left;
  root.left = node;
  update(node);
  update(root);
  return root;
}
function rotateRight(node: Node) {
  const root = node.left!;
  node.left = root.right;
  root.right = node;
  update(node);
  update(root);
  return root;
}

function insert(node: Node | null, value: number, balanced: boolean, rotations: string[]): Node {
  if (!node) return {value, left:null, right:null, height:1};
  if (value < node.value) node.left = insert(node.left,value,balanced,rotations);
  if (value > node.value) node.right = insert(node.right,value,balanced,rotations);
  update(node);
  if (!balanced) return node;
  const balance = height(node.left) - height(node.right);
  if (balance > 1) {
    if (value > node.left!.value) {
      rotations.push(`left at ${node.left!.value}`);
      node.left = rotateLeft(node.left!);
    }
    rotations.push(`right at ${node.value}`);
    return rotateRight(node);
  }
  if (balance < -1) {
    if (value < node.right!.value) {
      rotations.push(`right at ${node.right!.value}`);
      node.right = rotateRight(node.right!);
    }
    rotations.push(`left at ${node.value}`);
    return rotateLeft(node);
  }
  return node;
}

function remove(node: Node | null, value: number): Node | null {
  if (!node) return null;
  if (value < node.value) node.left = remove(node.left,value);
  else if (value > node.value) node.right = remove(node.right,value);
  else {
    if (!node.right) return node.left;
    if (!node.left) return node.right;
    let successor = node.right;
    while (successor.left) successor = successor.left;
    node.value = successor.value;
    node.right = remove(node.right,successor.value);
  }
  update(node);
  return node;
}

export function treeFrames(mode: TreeMode, commands: Command[]) {
  const frames: Frame[] = [];
  const heap: number[] = [];
  const keys = new Set<number>();
  let root: Node|null = null;

  function record(operation:number,line:number,message:string,active:number|null = null,visited:number[] = []) {
    const levels: number[][] = [];
    const branches: string[] = [];
    function collect(node: Node|null, depth:number) {
      if (!node) return;
      (levels[depth] ??= []).push(node.value);
      if (node.left || node.right) branches.push(`${node.value} → ${node.left?.value ?? "∅"}, ${node.right?.value ?? "∅"}`);
      collect(node.left,depth+1);
      collect(node.right,depth+1);
    }
    if (mode === "heap") {
      for (let start = 0, width = 1; start < heap.length; start += width, width *= 2) {
        levels.push(heap.slice(start,start+width));
      }
    } else collect(root,0);
    frames.push({levels,branches,message,active,visited:[...visited],operation,line});
  }

  record(0,0,"The structure starts empty.");
  for (const [index, command] of commands.entries()) {
    const operation = index + 1;
    if (mode === "heap") {
      if (command.type === "add") {
        let child = heap.push(command.value) - 1;
        while (child > 0) {
          const parent = Math.floor((child-1)/2);
          if (heap[parent] <= heap[child]) break;
          [heap[parent],heap[child]] = [heap[child],heap[parent]];
          child = parent;
          record(operation,1,`Move ${command.value} toward the root.`,command.value);
        }
        record(operation,1,`Added ${command.value}. The minimum is ${heap[0]}.`,command.value);
      } else {
        const previous = heap[0];
        const last = heap.pop();
        if (heap.length) {
          heap[0] = last!;
          let parent = 0;
          while (2 * parent + 1 < heap.length) {
            let child = 2 * parent + 1;
            if (child+1 < heap.length && heap[child+1] < heap[child]) child++;
            if (heap[parent] <= heap[child]) break;
            [heap[parent],heap[child]] = [heap[child],heap[parent]];
            parent = child;
            record(operation,2,`Sift ${heap[child]} down one level.`,heap[child]);
          }
        }
        record(operation,2,previous === undefined ? "The heap is empty." : `Removed minimum ${previous}.`,heap[0] ?? null);
      }
      continue;
    }
    if (command.type === "add") {
      const rotations: string[] = [];
      if (keys.has(command.value)) {
        record(operation,1,`Key ${command.value} already exists.`,command.value);
        continue;
      }
      keys.add(command.value);
      root = insert(root,command.value,mode==="avl",rotations);
      record(operation,rotations.length ? 2 : 1,rotations.length
        ? `Inserted ${command.value}. Rotations: ${rotations.join(", ")}.`
        : `Inserted ${command.value}.`,command.value);
    } else if (command.type === "remove") {
      if (keys.delete(command.value)) {
        root = remove(root,command.value);
        record(operation,1,`Removed ${command.value}.`);
      } else record(operation,1,`Key ${command.value} is absent.`);
    } else {
      const visited: number[] = [];
      const line = mode === "avl" ? 3 : 2;
      function visit(node: Node|null) {
        if (!node) return;
        function emit(value: number) {
          visited.push(value);
          record(operation,line,`${command.type}: visit ${value}.`,value,visited);
        }
        if (command.type === "preorder") emit(node.value);
        visit(node.left);
        if (command.type === "inorder") emit(node.value);
        visit(node.right);
        if (command.type === "postorder") emit(node.value);
      }
      if (root) visit(root);
      else record(operation,line,"There are no nodes to visit.");
    }
  }
  return frames;
}
