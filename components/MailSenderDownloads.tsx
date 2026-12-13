"use client";

import { useEffect, useState } from "react";

const BASE = "https://github.com/107SASA/mail-sender-downloads/releases/latest/download/";

const FIX = 'xattr -dr com.apple.quarantine "/Applications/Mail Sender.app"';

const builds = [
  { os: "win", name: "Windows", needs: "Windows 10 or 11", file: "MailSender-Setup.exe", size: "31 MB",
    icon: <path d="M3 5.5 10.5 4.4v7.1H3zm0 13L10.5 19.6v-7H3zm8.5 1.3L21 21v-8.4h-9.5zm0-15.6V11.5H21V3z" /> },
  { os: "mac", name: "Mac", needs: "Apple silicon (M1 or newer)", file: "MailSender-mac.dmg", size: "33 MB",
    icon: <path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.9-.9-3.1-.8C6.8 7.3 5.3 8.2 4.5 9.6c-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.6 1.3-2.7 0 0-2.7-1-2.7-3.9zM14.1 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z" /> },
];

export default function MailSenderDownloads() {
  // Highlight the build for the visitor's computer once we know it (client only).
  const [mine, setMine] = useState<string | null>(null);
  useEffect(() => {
    const ua = navigator.userAgent;
    setMine(/Windows/i.test(ua) ? "win" : /Macintosh|Mac OS X/i.test(ua) && !/iPhone|iPad/i.test(ua) ? "mac" : null);
  }, []);

  const [tab, setTab] = useState<"mac" | "win">("mac");
  const [copied, setCopied] = useState(false);
  useEffect(() => { if (mine === "win" || mine === "mac") setTab(mine); }, [mine]);
  const copy = () => navigator.clipboard?.writeText(FIX).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); });

  return (
    <>
    <div className="ms-grid">
      {builds.map(b => (
        <div key={b.os} className={`ms-card${mine === b.os ? " ms-mine" : ""}`} data-reveal>
          {mine === b.os && <span className="ms-tag">Your computer</span>}
          <svg className="ms-ico" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">{b.icon}</svg>
          <h2>Mail Sender for {b.name}</h2>
          <p>{b.needs}</p>
          <a className="btn primary" href={BASE + b.file} download>Download for {b.name}</a>
          <a className="ms-how" href="#install" onClick={() => setTab(b.os as "mac" | "win")}>How to install →</a>
          <small>{b.file} · {b.size}</small>
        </div>
      ))}
    </div>

    <div className="ms-guide" id="install" data-reveal>
      <h2>How to install</h2>
      <p className="ms-why">
        Mail Sender is not yet signed with a paid Apple or Microsoft developer certificate, so your computer shows a
        warning the first time you open it. That is expected. Follow these steps once and it opens normally after that.
      </p>
      <div className="u-tabs" role="tablist">
        <button role="tab" aria-selected={tab === "mac"} className={tab === "mac" ? "on" : ""} onClick={() => setTab("mac")}>Mac</button>
        <button role="tab" aria-selected={tab === "win"} className={tab === "win" ? "on" : ""} onClick={() => setTab("win")}>Windows</button>
      </div>

      {tab === "mac" ? (
        <ol className="ms-steps">
          <li><b>Open the download.</b> Double-click <code>MailSender-mac.dmg</code>, then drag <b>Mail Sender</b> into the <b>Applications</b> folder.</li>
          <li><b>Open it once.</b> Open Mail Sender from Applications. macOS says it can&apos;t verify the app. Click <b>Done</b> (not Move to Trash).</li>
          <li><b>Allow it.</b> Open <b>System Settings → Privacy &amp; Security</b>, scroll down to the message about Mail Sender and click <b>Open Anyway</b>. Enter your Mac password if asked.</li>
          <li><b>Open it again</b> and click <b>Open</b>. From now on it opens like any other app.</li>
          <li className="ms-alt">
            <b>Says the app is “damaged”, or there&apos;s no Open Anyway button?</b> Open <b>Terminal</b> (press ⌘ Space, type Terminal), paste this line, press Return, then open Mail Sender again:
            <div className="ms-cmd"><code>{FIX}</code><button onClick={copy}>{copied ? "Copied ✓" : "Copy"}</button></div>
          </li>
        </ol>
      ) : (
        <ol className="ms-steps">
          <li><b>Run the installer.</b> Double-click <code>MailSender-Setup.exe</code>. If your browser asks whether to keep the file, choose <b>Keep</b>.</li>
          <li><b>Get past the blue warning.</b> Windows shows “Windows protected your PC”. Click <b>More info</b>, then <b>Run anyway</b>.</li>
          <li><b>Allow changes.</b> If Windows asks “Do you want to allow this app to make changes to your device?”, click <b>Yes</b>.</li>
          <li><b>Done.</b> The installer finishes on its own. Open Mail Sender from the Start menu or the desktop shortcut.</li>
          <li className="ms-alt"><b>Antivirus blocked it?</b> Some antivirus tools stop new unsigned apps. Allow <code>MailSender-Setup.exe</code> in your antivirus, or write to us and we&apos;ll help.</li>
        </ol>
      )}
    </div>
    </>
  );
}
