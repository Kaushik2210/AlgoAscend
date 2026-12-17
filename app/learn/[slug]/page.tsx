import { notFound } from "next/navigation";
import { BookOpen } from "lucide-react";
import { lessons, stages } from "@/lib/curriculum";
import { LessonView } from "@/components/lesson-view";
import { lessonGraphs } from "@/lib/lesson-graphs";
import { lessonTables } from "@/lib/lesson-tables";
import { traceQuestions } from "@/lib/trace-questions";

export async function generateMetadata({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const item = lessons.find(entry => entry.id === slug);
  return {title: item?.title ?? "Page unavailable"};
}

export function generateStaticParams() {
  return lessons.map(lesson => ({slug: lesson.id}));
}

export default async function LessonPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const lesson = lessons.find(item => item.id === slug);
  if (!lesson) notFound();
  return <div className="shell inner-page course-page">
    <div className="section-marker eyebrow"><BookOpen size={16} aria-hidden="true"/> {stages[lesson.stage].toUpperCase()} · {lesson.minutes} MIN</div>
    <h1>{lesson.title}</h1>
    <p className="lede">{lesson.objective}</p>
    <LessonView key={lesson.id} lesson={lesson} graph={lessonGraphs[lesson.id]} table={lessonTables[lesson.id]} check={traceQuestions[lesson.id]}/>
  </div>;
}
