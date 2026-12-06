import Link from "next/link";
import { PracticeWorkshop } from "@/components/practice-workshop";

export const metadata = { title: "Practice workshop" };

export default function PracticeWorkshopPage() {
  return <div className="shell inner-page">
    <Link className="text-link" href="/practice">Back to practice</Link>
    <h1>Practice workshop.</h1>
    <p className="lede">Find a failing input, repair the logic, and explain how the running time grows.</p>
    <PracticeWorkshop/>
  </div>;
}
