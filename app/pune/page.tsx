import type { Metadata } from "next";
import AskSarvesh from "@/components/AskSarvesh";
import Motion from "@/components/Motion";
import CityPage from "@/components/CityPage";
import { Nav, Contact } from "@/components/Sections";
import { cities } from "@/content/profile";

const c = cities.find(x => x.slug === "pune")!;

export const metadata: Metadata = {
  title: c.title,
  description: c.description,
  alternates: { canonical: "/pune" },
  openGraph: { title: c.title, description: c.description, url: "/pune", type: "website" },
};

export default function PunePage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <CityPage c={c} />
        <Contact />
      </main>
      <AskSarvesh />
      <Motion />
    </>
  );
}
