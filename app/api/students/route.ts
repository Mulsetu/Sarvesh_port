import { limited } from "@/lib/ratelimit";
import { sameOrigin, forbidden, overBudget, readJson } from "@/lib/guard";
import { addStudent, cleanStudent } from "@/lib/students";

export const dynamic = "force-dynamic";

// A student registers from the form on /students.
export async function POST(req: Request) {
  if (!sameOrigin(req)) return forbidden();
  if (limited(req, 5, 60 * 60 * 1000, "students")) {
    return Response.json({ error: "Too many registrations from this network. Please try again later." }, { status: 429 });
  }
  if (overBudget("students", 150, 60 * 60 * 1000)) return Response.json({ error: "Too many registrations right now. Please try again later." }, { status: 429 });
  const body = await readJson(req, 8_000);
  if (!body) return Response.json({ error: "Bad request." }, { status: 400 });
  if (body.website) return Response.json({ ok: true }); // honeypot: bots fill the hidden field
  const c = cleanStudent(body);
  if (!c.ok) return Response.json({ error: c.error }, { status: 400 });
  const r = await addStudent(c.student);
  if (r === "duplicate") return Response.json({ error: "This email is already registered." }, { status: 409 });
  if (r === "error") return Response.json({ error: "Could not save right now. Please try again in a minute." }, { status: 500 });
  return Response.json({ ok: true });
}
