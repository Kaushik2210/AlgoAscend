type Structure = "stack" | "queue" | "linked";
type Command = { type: "add"; value: number } | { type: "remove" | "peek" };
type Node = { value: number; next: Node | null };

export const structureLessons = {
  stack: { title: "Stack", lesson: "stacks-and-brackets", endpoint: "Top", add: "Push onto the top", remove: "Pop the top" },
  queue: { title: "Queue", lesson: "circular-queues", endpoint: "Front", add: "Enqueue at the rear", remove: "Dequeue from the front" },
  linked: { title: "Singly linked list", lesson: "singly-linked-lists", endpoint: "Head", add: "Create a node before the head", remove: "Point the head at its successor" },
} as const;

export function structureOperations(input: string): Command[] {
  const tokens = input.split(",").map(token => token.trim());
  if (tokens.length > 24) throw new Error("Enter up to 24 comma-separated commands.");
  return tokens.map(token => {
    if (token === "remove" || token === "peek") return { type: token };
    const match = /^add:(-?\d{1,3})$/.exec(token);
    if (match) return { type: "add", value: Number(match[1]) };
    throw new Error("Use add:4, remove, or peek. Values may be between −999 and 999.");
  });
}

export function runStructure(mode: Structure, commands: Command[]) {
  let head: Node | null = null;
  let tail: Node | null = null;
  const definition = structureLessons[mode];
  const initial = { values: [] as number[], line: 0, message: "The structure starts empty.", endpoint: null as number | null };
  const frames = [initial];
  for (const command of commands) {
    let message: string;
    if (command.type === "add") {
      if (mode === "queue" && tail) {
        tail.next = { value: command.value, next: null };
        tail = tail.next;
      } else {
        head = { value: command.value, next: head };
        tail ??= head;
      }
      message = `${definition.add}. Added ${command.value}.`;
    } else if (!head) {
      message = "The structure is empty. There is no value to read.";
    } else if (command.type === "remove") {
      message = `Removed ${head.value}. ${definition.remove}.`;
      head = head.next;
      if (!head) tail = null;
    } else {
      message = `${definition.endpoint} is ${head.value}. Peek leaves the structure unchanged.`;
    }
    const values: number[] = [];
    for (let node = head; node; node = node.next) values.push(node.value);
    if (mode === "stack") values.reverse();
    frames.push({ values, line: command.type === "add" ? 1 : command.type === "remove" ? 2 : 3, message, endpoint: head?.value ?? null });
  }
  return frames;
}
