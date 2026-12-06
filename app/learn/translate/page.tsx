import Link from "next/link";
import { CodeTranslator } from "@/components/code-translator";
import { lessons } from "@/lib/curriculum";

export const metadata = { title: "Compare implementations" };

const ids = ["input-output", "running-total", "binary-search"];
const examples = ids.flatMap(id => {
  const lesson = lessons.find(lesson => lesson.id === id);
  return lesson ? [{id, title:lesson.title, code:lesson.code, invariant:lesson.formal}] : [];
});

export default function TranslatePage() {
  return <div className="shell inner-page">
    <Link className="text-link" href="/learn">Back to roadmap</Link>
    <h1>Compare implementations.</h1>
    <p className="lede">Read the same algorithm in two languages and identify the state each version must preserve.</p>
    <CodeTranslator examples={examples}/>
  </div>;
}
