import Link from "next/link";
import { ArrowRight, ArrowUpRight, ScanSearch, Terminal } from "lucide-react";
import { DailyPractice } from "@/components/daily-practice";
import { ConstraintAnalyzer } from "@/components/constraint-analyzer";
import { PracticeLibrary } from "@/components/practice-library";
import { lessons, stages } from "@/lib/curriculum";
import { problems } from "@/lib/problems";

export const metadata = { title: "Practice library" };

const lessonById = new Map(lessons.map(lesson => [lesson.id, lesson]));

export default function Practice() {
  const challenges = problems.map(({ id, title, topic, description, lesson }) => {
    const source = lessonById.get(lesson);
    if (!source) throw new Error(`Unknown lesson: ${lesson}`);
    return { id, title, topic, description, lessonTitle: source.title, stage: source.stage };
  });
  return <div className="shell inner-page">
    <div className="section-marker eyebrow"><Terminal size={16} aria-hidden="true"/> PRACTICE</div>
    <h1>Make the idea work.</h1>
    <p className="lede">Choose a challenge and reason through the constraints before implementing a solution.</p>
    <section className="surface practice-transfer">
      <div><h2>Signal Sprint</h2><p>Score points across three judged challenges in 25 minutes.</p></div>
      <Link className="button secondary" href="/practice/contests">Open timed contest <ArrowRight size={16} aria-hidden="true"/></Link>
    </section>
    <DailyPractice/>
    <PracticeLibrary challenges={challenges} stages={stages}/>
    <section className="surface practice-transfer">
      <div><h2>Pattern Detective</h2><p>Choose an approach from the clues before you see the topic.</p></div>
      <Link className="button secondary" href="/practice/patterns">Open Pattern Detective <ScanSearch size={16} aria-hidden="true"/></Link>
    </section>
    <section className="surface practice-transfer"><div><h2>Practice workshop</h2><p>Debug a candidate, generate counterexamples, and check time complexity.</p></div><Link className="button secondary" href="/practice/workshop">Open practice workshop</Link></section>
    <ConstraintAnalyzer/>
    <section className="surface practice-transfer">
      <div><h2>Practice on other platforms</h2><p>Apply the same concepts on LeetCode, Codeforces, and other judges.</p></div>
      <Link className="button secondary" href="/practice/external">Explore external practice <ArrowUpRight size={16} aria-hidden="true"/></Link>
    </section>
  </div>;
}
