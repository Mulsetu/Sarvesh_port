"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATUSES } from "@/lib/statuses";

// Registration form for mentored students. On success the page refreshes so the new name shows in the register.
export default function StudentRegister() {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setState("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const r = await fetch("/api/students", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setError(j.error || "Something went wrong. Please try again."); setState("idle"); return; }
      form.reset();
      setState("done");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="st-form st-done" role="status">
        <b>You are registered.</b>
        <p>Your name is now in the register below. Your phone and email stay private.</p>
        <button className="btn ghost" type="button" onClick={() => setState("idle")}>Register another student</button>
      </div>
    );
  }

  return (
    <form className="st-form" onSubmit={submit}>
      <div className="st-grid">
        <label>Full name<input name="name" required maxLength={80} autoComplete="name" /></label>
        <label>Designation<input name="designation" required maxLength={120} placeholder="e.g. B.Tech CSE, 3rd year, PCU" /></label>
        <label>Mobile number<input name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="+91 98765 43210" /></label>
        <label>Email<input name="email" type="email" required maxLength={160} autoComplete="email" /></label>
        <label className="wide">Project<textarea name="project" required maxLength={300} rows={2} placeholder="What are you building, in one or two lines?" /></label>
        <label>Current status
          <select name="status" required defaultValue="">
            <option value="" disabled>Choose one</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label>AI in the project<input name="ai_status" maxLength={300} placeholder="e.g. Using Gemini for chat, not started yet" /></label>
        <label className="st-hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="st-privacy">Only your name, designation, project and status are shown in the register. Your mobile number and email stay private.</p>
      {error && <p className="st-error" role="alert">{error}</p>}
      <button className="btn primary" type="submit" disabled={state === "sending"}>{state === "sending" ? "Registering…" : "Register"}</button>
    </form>
  );
}
