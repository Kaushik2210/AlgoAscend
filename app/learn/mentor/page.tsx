import Link from "next/link";
import { MentorStudio } from "@/components/mentor-studio";
import { problems } from "@/lib/problems";

export const metadata = { title: "AlgoMentor" };

export const dynamic = "force-dynamic";

export default function MentorPage() {
  const topics=problems.map(problem=>({
    ...problem,
    // The tutor needs only the first edge case, not the full editorial.
    editorial:{approach:"",correctness:"",complexity:problem.editorial.complexity,edgeCases:problem.editorial.edgeCases.slice(0,1)},
  })).sort((a,b)=>a.topic.localeCompare(b.topic));

  return <div className="shell inner-page">
    <Link className="text-link" href="/learn">Back to roadmap</Link>
    <h1>Study with AlgoMentor.</h1>
    <p className="lede">Choose a topic and work through a hint, explanation, or practice interview question.</p>
    <MentorStudio topics={topics} hosted={Boolean(process.env.MENTOR_CHAT_URL && process.env.MENTOR_MODEL)}/>
  </div>;
}
