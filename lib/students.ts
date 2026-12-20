// Students Sarvesh mentors. They register on /students; the register on that page lists them.
// Stored in the Supabase table "mentored_students" (see supabase/students.sql) when SUPABASE_URL and
// SUPABASE_SERVICE_ROLE_KEY are set; on your computer without those, in students/registered.json.
// Phone and email are private: they are saved, but never sent to the browser.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { STATUSES, type Status } from "@/lib/statuses";

export type StudentInput = {
  name: string; phone: string; email: string; designation: string;
  project: string; status: Status; ai_status: string;
};
// What the public register shows.
export type PublicStudent = Pick<StudentInput, "name" | "designation" | "project" | "status" | "ai_status"> & { created_at: string };

export function cleanStudent(x: Record<string, unknown>): { ok: true; student: StudentInput } | { ok: false; error: string } {
  const s = (v: unknown, n: number) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, n) : "");
  const name = s(x.name, 80);
  const email = s(x.email, 160).toLowerCase().replace(/\s+/g, "");
  const phone = s(x.phone, 20).replace(/[^\d+]/g, "");
  const designation = s(x.designation, 120);
  const project = s(x.project, 300);
  const ai_status = s(x.ai_status, 300);
  const status = STATUSES.find(t => t === x.status);
  if (name.length < 2) return { ok: false, error: "Please enter your full name." };
  if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) return { ok: false, error: "Please enter a valid email address." };
  const digits = phone.replace(/\D/g, "").length;
  if (digits < 10 || digits > 15) return { ok: false, error: "Please enter a valid mobile number." };
  if (!designation) return { ok: false, error: "Please enter your designation." };
  if (!project) return { ok: false, error: "Please tell us about your project." };
  if (!status) return { ok: false, error: "Please choose your project's current status." };
  return { ok: true, student: { name, phone, email, designation, project, status, ai_status } };
}

function supabase() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`; // legacy service_role JWT
  return { base: `${url.replace(/\/$/, "")}/rest/v1/mentored_students`, headers };
}

const localFile = () => path.join(process.cwd(), "students", "registered.json");
type LocalRow = StudentInput & { visible: boolean; created_at: string };
async function readLocal(): Promise<LocalRow[]> {
  try { return JSON.parse(await readFile(localFile(), "utf8")); } catch { return []; }
}

export async function addStudent(st: StudentInput): Promise<"ok" | "duplicate" | "error"> {
  const db = supabase();
  if (db) {
    try {
      const r = await fetch(db.base, {
        method: "POST", headers: { ...db.headers, Prefer: "return=minimal" },
        body: JSON.stringify(st), signal: AbortSignal.timeout(8000),
      });
      if (r.ok) return "ok";
      if (r.status === 409) return "duplicate";
      console.warn("supabase student", r.status, (await r.text().catch(() => "")).slice(0, 300));
    } catch (e) { console.warn("supabase student failed", e); }
    return "error";
  }
  if (process.env.VERCEL) { console.warn("students: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY"); return "error"; }
  const rows = await readLocal();
  if (rows.some(r => r.email === st.email)) return "duplicate";
  rows.push({ ...st, visible: true, created_at: new Date().toISOString() });
  await mkdir(path.dirname(localFile()), { recursive: true });
  await writeFile(localFile(), JSON.stringify(rows, null, 2));
  return "ok";
}

export async function listStudents(): Promise<PublicStudent[]> {
  const db = supabase();
  if (db) {
    try {
      const r = await fetch(`${db.base}?select=name,designation,project,status,ai_status,created_at&visible=eq.true&order=created_at.desc&limit=500`, {
        headers: db.headers, cache: "no-store", signal: AbortSignal.timeout(8000),
      });
      if (r.ok) return await r.json();
      console.warn("supabase students list", r.status, (await r.text().catch(() => "")).slice(0, 300));
    } catch (e) { console.warn("supabase students list failed", e); }
    return [];
  }
  return (await readLocal()).filter(r => r.visible)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map(({ name, designation, project, status, ai_status, created_at }) => ({ name, designation, project, status, ai_status, created_at }));
}
