import type { Metadata } from "next";
import Link from "next/link";
import AskSarvesh from "@/components/AskSarvesh";
import Motion from "@/components/Motion";
import { Nav, Contact } from "@/components/Sections";
import MailSenderDownloads from "@/components/MailSenderDownloads";
import { person } from "@/content/profile";

// Download page for the Mail Sender desktop app. Installers live in the public
// 107SASA/mail-sender-downloads repo; the links always resolve to the latest release.
export const metadata: Metadata = {
  title: `Mail Sender: download for Windows and Mac — ${person.name}`,
  description: "Send a personal one-to-one email to everyone on your list, from your own mailbox. Free desktop app for Windows and Mac.",
  alternates: { canonical: "/mail-sender" },
};

export default function MailSenderPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <section className="band ms-page">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <Link className="u-back" href="/">← Back to home</Link>
              <span className="kicker">Download</span>
              <h1>Mail Sender</h1>
              <p className="lede">Send a personal one-to-one email to everyone on your list, from your own mailbox. Free desktop app for Windows and Mac, by Mulsetu.</p>
            </div>
            <MailSenderDownloads />
            <p className="ms-note">
              Every download is the newest version. Need help installing? Write to <a href="mailto:founder@mulsetu.com">founder@mulsetu.com</a>.
            </p>
          </div>
        </section>
        <Contact />
      </main>
      <AskSarvesh />
      <Motion />
    </>
  );
}
