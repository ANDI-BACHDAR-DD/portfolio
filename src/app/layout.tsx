import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { person, siteUrl } from "@/content/site";
import { display, mono, sans } from "./fonts";
import "./globals.css";

const description =
  "Andi Bachdar DD is a full-stack engineer in Yogyakarta, Indonesia, building TypeScript, Node.js and PostgreSQL apps that stay correct under load. Open to remote roles and freelance projects.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${person.name}, ${person.role}`, template: `%s | ${person.name}` },
  description,
  authors: [{ name: person.name, url: person.github }],
  openGraph: { type: "website", siteName: person.name, title: `${person.name}, ${person.role}`, description, url: "/" },
  twitter: { card: "summary_large_image", title: `${person.name}, ${person.role}`, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#131517" },
  ],
};

// Runs before paint, so a saved or system dark theme never flashes light first.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-paper text-ink antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
