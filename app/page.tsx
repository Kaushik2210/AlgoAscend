import Link from "next/link";
import { ArrowRight, ArrowUpRight, Braces, CodeXml, FlaskConical, GitBranch, GraduationCap, ScanLine, Terminal } from "lucide-react";
import { Brand } from "@/components/header";
import { SearchChallenge } from "@/components/search-challenge";
import { lessons } from "@/lib/curriculum";

const features = [
  { title: "Why can we skip half?", description: "Learn how a sorted list lets you rule out several values with one comparison.", icon: ScanLine, href: "/learn/binary-search", label: "Try a lesson", color: "purple" },
  { title: "What if values repeat?", description: "Add a second 67 and watch the search keep looking for the first match.", icon: FlaskConical, href: "/lab", label: "Open the lab", color: "cyan" },
  { title: "Can you code it?", description: "Find the first signal in a list. Run your code against test cases and reveal hints as you go.", icon: Terminal, href: "/practice/first-signal", label: "Solve a problem", color: "green" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span/> {lessons.length} LESSONS · NO SIGN-UP</div>
            <h1>Learn to think<br/><em>in algorithms.<svg aria-hidden="true" viewBox="0 0 440 24" preserveAspectRatio="none"><path d="M4 20Q167 -3 435 10Q250 5 140 19"/></svg></em></h1>
            <p>Make a prediction, watch what changes, then write the code yourself. Start with your first loop or train for a timed interview.</p>
            <div className="hero-actions">
              <Link className="button primary" href="/start">Start learning <ArrowRight size={18} aria-hidden="true"/></Link>
              <Link className="button secondary" href="/lab"><FlaskConical size={18} aria-hidden="true"/> Try the Visual Lab</Link>
            </div>
            <div className="hero-languages" aria-label="Supported languages"><span>START WITH</span><Link href="/start?language=c"><Braces size={16} aria-hidden="true"/> C</Link><Link href="/start?language=python"><CodeXml size={16} aria-hidden="true"/> Python</Link><Link href="/start?language=java"><Terminal size={16} aria-hidden="true"/> Java</Link></div>
          </div>
          <div className="hero-demo"><SearchChallenge /></div>
        </div>
      </section>
      <section className="shell loop-section" id="learning-loop">
        <div className="section-head"><h2>Take binary search further.</h2><Link className="text-link" href="/learn">Browse all lessons <ArrowRight size={17} aria-hidden="true"/></Link></div>
        <div className="feature-grid">
          {features.map(({title, description, icon: Icon, href, label, color}) =>
            <Link href={href} className="feature" key={title}>
              <div className={`feature-icon ${color}`}><Icon size={24} aria-hidden="true"/></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span>{label} <ArrowUpRight size={16} aria-hidden="true"/></span>
            </Link>)}
        </div>
      </section>
      <section className="paths-band"><div className="shell paths-grid">
        <div><div className="section-marker eyebrow"><span/> LEARNING PATHS</div><h2>Find your starting point.</h2><p>Explore the roadmap and choose a route for fundamentals, interviews, or contest practice.</p></div>
        <div className="path-links">
          <Link href="/start?goal=fundamentals"><GraduationCap size={20}/> Programming fundamentals <ArrowRight size={18}/></Link>
          <Link href="/start?goal=interviews"><Braces size={20}/> Interview preparation <ArrowRight size={18}/></Link>
          <Link href="/start?goal=contests"><GitBranch size={20}/> Competitive programming <ArrowRight size={18}/></Link>
        </div>
      </div></section>
      <section className="shell faq"><div><div className="section-marker eyebrow"><span/> COMMON QUESTIONS</div><h2>Before you begin.</h2></div><div>
        <details><summary>Do I need coding experience?</summary><p>No. Start with input and output, then work up to tracing a search or a sort.</p></details>
        <details><summary>Can I switch programming languages?</summary><p>Yes. Choose C, Python or Java when setting up your path. You can switch languages in the lesson and practice workspace.</p></details>
        <details><summary>Do I need an account or an AI subscription?</summary><p>The guest lessons, visual lab, and authored hints are available without an account or an AI subscription. This browser keeps your settings and progress.</p></details>
      </div></section>
      <footer><div className="shell footer-inner"><Brand/><span>Learn. Think. Code. Compete. Master.</span><Link href="https://github.com/Kaushik2210/AlgoAscend">View source <ArrowUpRight size={16}/></Link></div></footer>
    </>
  );
}
