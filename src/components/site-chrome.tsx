import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { person } from "@/content/site";

const item = "rounded-md px-2.5 py-2 max-[359px]:px-1.5 text-muted transition-colors hover:text-ink sm:px-3";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-md print:hidden">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" className="wide text-[1.05rem] max-[359px]:text-[0.95rem] tracking-[-0.015em] whitespace-nowrap">
          {person.name}
        </Link>
        <nav aria-label="Main" className="flex items-center text-[0.95rem]">
          <Link href="/#work" className={item}>Work</Link>
          <Link href="/#background" className={`${item} max-sm:hidden`}>Background</Link>
          <Link href="/cv" className={item}>CV</Link>
          <a href={`mailto:${person.email}`} className={`${item} max-[439px]:hidden`}>Email</a>
          <span className="ml-1.5 sm:ml-2"><ThemeToggle /></span>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule print:hidden">
      <div className="wrap flex flex-col gap-3 py-8 text-[0.95rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {person.name}, {person.location}
        </p>
        <p className="flex gap-5">
          <a className="link" href={`mailto:${person.email}`}>Email</a>
          <a className="link" href={person.github}>GitHub</a>
          <a className="link" href={person.linkedin}>LinkedIn</a>
        </p>
      </div>
    </footer>
  );
}
