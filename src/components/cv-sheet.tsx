import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { contact, cv, type Lang } from "@/content/cv";

const bare = (url: string) => url.replace(/^https:\/\//, "");

function Section({ title, children, first = false, turn = false }: { title: string; children: ReactNode; first?: boolean; /** Starts the second sheet. */ turn?: boolean }) {
  return (
    <section className={`cv-section grid gap-x-8 gap-y-3 md:grid-cols-[9.5rem_minmax(0,1fr)] ${first ? "" : "border-t border-rule"} ${turn ? "print:break-before-page print:border-0 print:pt-0" : ""}`}>
      <h2 className="font-display text-[1.05rem] leading-snug font-semibold tracking-tight text-accent">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** One line with a date at its right edge. */
const Line = ({ children, date }: { children: ReactNode; date?: string | undefined }) => (
  <div className="flex items-baseline justify-between gap-5"><div className="min-w-0">{children}</div>{date && <span className="shrink-0 whitespace-nowrap text-muted tabular-nums">{date}</span>}</div>
);

/** The CV as a page on the site and, printed, as two sheets of A4. */
export function CvSheet({ lang }: { lang: Lang }) {
  const c = cv[lang];
  const works = (list: typeof c.research) => (
    <ul className="cv-list">
      {list.map((w) => (
        <li key={w.name} className="break-inside-avoid">
          <p><a href={w.href} className="cv-link font-semibold">{w.name}</a> <span className="text-muted">{w.stack} · <a href={w.code} className="cv-link">{c.page.code}</a></span></p>
          <p>{w.text}</p>
        </li>
      ))}
    </ul>
  );
  const pairs = (list: typeof c.skills) => <dl className="cv-pairs">{list.map((p) => <div key={p.term} className="grid break-inside-avoid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4"><dt className="font-semibold">{p.term}</dt><dd>{p.text}</dd></div>)}</dl>;

  return (
    <div lang={lang} className="mx-auto w-full max-w-[58rem] px-5 pt-8 sm:px-8 sm:pt-12 print:max-w-none print:p-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <a href={c.page.pdf} download className="rounded-full bg-ink px-5 py-2.5 font-medium text-paper transition-opacity hover:opacity-85">{c.page.download}</a>
        <Link href={c.page.otherHref} hrefLang={lang === "en" ? "id" : "en"} className="link">{c.page.other}</Link>
      </div>

      <article className="cv rounded-lg border border-rule bg-surface px-5 py-8 sm:px-12 sm:py-12 print:rounded-none print:border-0 print:bg-transparent print:p-0">
        <header className="cv-head relative">
          <div className="min-w-0">
            <h1 className="pr-24 font-display text-4xl leading-none font-semibold tracking-[-0.03em] sm:pr-36 sm:text-5xl">{contact.name}</h1>
            <p className="cv-headline mt-3 pr-24 text-lg font-medium text-accent sm:pr-36">{c.headline}</p>
            <ul className="cv-contact mt-6 flex sm:mt-4 sm:pr-36 flex-wrap gap-x-5 gap-y-1 text-[0.95rem]">
              <li>{c.place}</li>
              {/* scripts/build-cv.mjs writes the phone number here: it belongs on paper, not in the page. */}
              <li id="cv-phone" className="hidden" />
              <li><a className="cv-link" href={`mailto:${contact.email}`}>{contact.email}</a></li>
              {[contact.site, contact.linkedin, contact.github].map((url) => <li key={url}><a className="cv-link break-words" href={`https://${url}`}>{bare(url)}</a></li>)}
            </ul>
          </div>
          <Image src="/andi-bachdar-dd.webp" width={360} height={480} alt={c.page.photo} priority unoptimized className="cv-photo absolute top-0 right-0 h-auto w-20 rounded-md sm:w-28" />
        </header>

        <Section title={c.labels.profile} first><p>{c.profile}</p></Section>

        <Section title={c.labels.experience}>
          <ol className="cv-list">
            {c.experience.map((e) => (
              <li key={e.title} className="break-inside-avoid">
                <Line date={e.period}><span className="font-semibold">{e.title}</span></Line>
                <p className="text-muted">{e.org}</p>
                {e.points && <ul className="cv-points">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              </li>
            ))}
          </ol>
        </Section>

        <Section title={c.labels.education}>
          <ul className="cv-list">{c.education.map((e) => <li key={e.title}><Line date={e.period}><span className="font-semibold">{e.title}</span></Line><p className="text-muted">{e.org}</p></li>)}</ul>
        </Section>

        <Section title={c.labels.publication}>
          <p>{c.publication.text}</p>
          <p><a className="cv-link break-words" href={`https://doi.org/${c.publication.doi}`}>doi.org/{c.publication.doi}</a></p>
          <p className="text-muted">{c.publication.note}</p>
        </Section>

        <Section title={c.labels.research}>{works(c.research)}</Section>

        <Section title={c.labels.engineering} turn>
          {works(c.engineering)}
          <p className="cv-more"><span className="font-semibold">{c.more.label}:</span> {c.more.items.map((m, i) => <span key={m.name}>{i > 0 && ", "}<a className="cv-link" href={m.href}>{m.name}</a> ({m.text})</span>)}.</p>
          <p className="cv-more text-muted">{c.method}</p>
          <div className="cv-more"><p><a className="cv-link font-semibold" href={c.coursework.href}>{c.coursework.name}</a> <span className="text-muted">{c.coursework.stack}</span></p><p>{c.coursework.text}</p></div>
        </Section>

        <Section title={c.labels.skills}>{pairs(c.skills)}</Section>

        <Section title={c.labels.certifications}>
          <ul className="cv-tight">{c.certifications.map((x) => <li key={x.term} className="break-inside-avoid"><Line date={x.date}>{x.href ? <a className="cv-link font-semibold" href={x.href}>{x.term}</a> : <span className="font-semibold">{x.term}</span>} <span className="text-muted">{x.text}</span></Line></li>)}</ul>
        </Section>

        <Section title={c.labels.languages}>{pairs(c.languages)}</Section>
      </article>
    </div>
  );
}
