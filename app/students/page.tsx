import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import AskSarvesh from "@/components/AskSarvesh";
import Motion from "@/components/Motion";
import { Nav, Contact } from "@/components/Sections";
import StudentRegister from "@/components/StudentRegister";
import { listStudents } from "@/lib/students";
import { person } from "@/content/profile";

// Students Sarvesh mentors: they register here, and everyone registered is listed below the form.
export const metadata: Metadata = {
  title: `Mentored students — ${person.name}`,
  description: "Students mentored by Sarvesh Gadkari, their projects and where each project stands.",
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default async function StudentsPage() {
  await connection(); // always show the latest register
  const students = await listStudents();
  return (
    <>
      <Nav base="/" />
      <main>
        <section className="band st-page">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <Link className="u-back" href="/">← Back to home</Link>
              <span className="kicker">Mentoring</span>
              <h1>Mentored students</h1>
              <p className="lede">Students I mentor on building real products with AI. If you are one of them, register below and your project joins the register.</p>
            </div>

            <h2 className="st-h">Register as a student</h2>
            <StudentRegister />

            <h2 className="st-h" id="register">Student register <span className="st-count">{students.length}</span></h2>
            {students.length === 0 ? (
              <p className="st-empty">No students registered yet. Be the first.</p>
            ) : (
              <ul className="st-list">
                {students.map((s, i) => (
                  <li key={`${s.name}-${s.created_at}-${i}`} className="st-card">
                    <div className="st-top">
                      <b>{s.name}</b>
                      <span className={`st-badge st-${s.status.toLowerCase().replace(/\s+/g, "-")}`}>{s.status}</span>
                    </div>
                    <span className="st-role">{s.designation}</span>
                    <p className="st-proj">{s.project}</p>
                    {s.ai_status && <p className="st-ai"><em>AI:</em> {s.ai_status}</p>}
                    <time dateTime={s.created_at}>Joined {fmt(s.created_at)}</time>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
        <Contact />
      </main>
      <AskSarvesh />
      <Motion />
    </>
  );
}
