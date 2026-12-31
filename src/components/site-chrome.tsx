import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { person } from "@/content/site";

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
);

export function SiteHeader() {
  return (
    <header className="border-b print:hidden border-rule">
      <Container className="flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Link href="/" className="whitespace-nowrap font-display text-base max-[359px]:text-sm font-semibold tracking-tight sm:text-lg">
          {person.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-0.5 text-[0.95rem] max-[359px]:text-sm sm:gap-2">
          <Link href="/#work" className="rounded px-1.5 py-1.5 text-muted hover:text-ink max-[359px]:px-1 sm:px-2">
            Work
          </Link>
          <Link href="/#about" className="rounded px-1.5 py-1.5 text-muted hover:text-ink max-[359px]:px-1 sm:px-2">
            About
          </Link>
          <Link href="/cv" className="rounded px-1.5 py-1.5 text-muted hover:text-ink max-[359px]:px-1 sm:px-2">
            CV
          </Link>
          <ThemeToggle />
        </nav>
      </Container>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 print:hidden border-t border-rule">
      <Container className="flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {person.name}, {person.location}.
        </p>
        <p className="flex gap-4">
          <a className="link" href={`mailto:${person.email}`}>
            Email
          </a>
          <a className="link" href={person.github}>
            GitHub
          </a>
          <a className="link" href={person.linkedin}>
            LinkedIn
          </a>
        </p>
      </Container>
    </footer>
  );
}
