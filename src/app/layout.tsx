import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { person, siteUrl } from "@/content/site";
import { display, mono, night, sans } from "./fonts";
import "./globals.css";

const description =
  "Andi Bachdar DD is a full-stack engineer and mobility researcher in Yogyakarta, Indonesia. 23 live projects in TypeScript, Node.js and PostgreSQL, each with a result you can check.";
const title = `${person.name}, ${person.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${person.name}` },
  description,
  authors: [{ name: person.name, url: person.github }],
  openGraph: { type: "website", siteName: person.name, title, description, url: "/" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#071a21" };

// Dark is the design. Whoever chose light gets it before the first paint.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${night.variable} ${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-paper text-ink antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
