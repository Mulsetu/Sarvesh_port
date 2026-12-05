import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./sections.css";
import { person } from "@/content/profile";

export const metadata: Metadata = {
  title: `${person.name} — Startup CTO & AI product engineer`,
  description: person.sub,
  openGraph: { title: person.name, description: person.headline, type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1d6848" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Sora:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('theme')==='dark')d.dataset.theme='dark'}catch(e){}" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
