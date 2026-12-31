import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Architecture from "@/components/Architecture";
import Offers from "@/components/Offers";
import Faq from "@/components/Faq";
import CaseStudies from "@/components/CaseStudies";
import WorkGrid from "@/components/WorkGrid";
import Updates from "@/components/Updates";
import AskSarvesh from "@/components/AskSarvesh";
import Motion from "@/components/Motion";
import { Nav, Trust, Packages, Testimonials, Contact } from "@/components/Sections";

// The story in one scroll: who I am (avatar intro) → my journey → my work → how to work with me → contact.
// AI Sarvesh floats in the bottom-right corner on every screen.
export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Trust />
        <Journey />
        <Updates limit={2} />
        <Architecture />
        <Offers />
        <CaseStudies />
        <WorkGrid />
        <Packages />
        <Faq />
        <Testimonials />
        <Contact />
      </main>
      <AskSarvesh />
      <Motion />
    </>
  );
}
