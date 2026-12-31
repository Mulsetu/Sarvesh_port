import type { Metadata } from "next";
import Updates from "@/components/Updates";
import AskSarvesh from "@/components/AskSarvesh";
import Motion from "@/components/Motion";
import { Nav, Contact } from "@/components/Sections";
import { person } from "@/content/profile";

// The full journey in photos: every event, talk and milestone, with filters and the full-screen slider.
export const metadata: Metadata = {
  title: `Updates: the journey in photos — ${person.name}`,
  description: "Events, talks, awards, mentoring and the startup journey of Sarvesh Gadkari, in photos and videos.",
  alternates: { canonical: "/updates" },
};

export default function UpdatesPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <Updates page />
        <Contact />
      </main>
      <AskSarvesh />
      <Motion />
    </>
  );
}
