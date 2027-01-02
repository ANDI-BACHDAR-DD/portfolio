import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Rich } from "@/components/project-parts";
import { findProject, groups, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  const title = `${project.name}: ${project.tagline}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title, description: project.summary, url: `/work/${project.slug}`, images: [{ url: project.image.src, width: project.image.width, height: project.image.height, alt: project.image.alt }] },
  };
}

/** The order of the list on the first page. */
const ordered = groups.flatMap((group) => projects.filter((p) => p.group === group.id));
const h2 = "wide text-[1.75rem] sm:text-[2.2rem]";

export default async function CaseStudy({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const at = ordered.indexOf(project);
  const around = [["Previous", ordered.at(at - 1)!], ["Next", ordered[(at + 1) % ordered.length]!]] as const;

  return (
    <article aria-labelledby="title" className="pt-9 sm:pt-12">
      <div className="wrap">
        <Link href={`/#${project.slug}`} className="link text-muted hover:text-ink">All projects</Link>

        <header className="mt-7 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <h1 id="title" className="wide text-[clamp(2.5rem,7vw,5.75rem)]">{project.name}</h1>
            <p className="mt-5 max-w-[46ch] text-xl sm:text-2xl sm:leading-snug">{project.tagline}.</p>
          </div>
          <div className="border-l-[3px] border-accent pl-5 sm:pl-6">
            <p className="wide text-[2.6rem] text-accent sm:text-[3.4rem]">{project.metric.value}</p>
            <p className="mt-2 max-w-[36ch] text-lg leading-snug">{project.metric.label}.</p>
          </div>
        </header>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          {!project.offline && <a href={project.links.live} className="button button-main">Open the live site</a>}
          <a href={project.links.code} className={project.offline ? "button button-main" : "link"}>Code on GitHub</a>
          <a href={project.links.architecture} className="link">{project.links.architectureLabel}</a>
        </div>

        <figure className="mt-10 sm:mt-12">
          <div className="overflow-hidden rounded-xl border border-rule bg-surface">
            <Image src={project.image.src} width={project.image.width} height={project.image.height} alt={project.image.alt} priority sizes="(min-width: 84rem) 78rem, 100vw" className="shot h-auto w-full" />
          </div>
          <figcaption className="mt-3 max-w-[80ch] text-[0.95rem] text-muted">{project.image.alt}.</figcaption>
        </figure>

        <div className="mt-16 grid gap-x-16 gap-y-8 sm:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <p className="text-xl leading-relaxed sm:text-[1.45rem] sm:leading-[1.5]">{project.summary}</p>
          <ul className="flex flex-col">
            {project.highlights.map((h) => <li key={h} className="border-t border-rule py-5 text-lg first:pt-0 first:border-0 lg:first:pt-1"><Rich text={h} /></li>)}
          </ul>
        </div>
      </div>

      <section aria-labelledby="try" className="mt-20 border-y border-rule bg-surface py-16 sm:mt-28 sm:py-20">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 id="try" className={h2}>Check it yourself</h2>
            <p className="mt-4 text-lg"><Rich text={project.proof} /></p>
            {project.offline && <p className="mt-4 text-lg text-stop">The live demo is offline right now. These steps work again when its database is back. Until then, the code is on GitHub.</p>}
          </div>
          <ol className="flex flex-col">
            {project.tryIt.map((step, i) => (
              <li key={step} className="grid grid-cols-[2.25rem_minmax(0,1fr)] border-t border-rule py-4 first:border-0 first:pt-1">
                <span aria-hidden className="font-semibold text-accent">{i + 1}</span>
                <span><Rich text={step} /></span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="wrap mt-20 grid gap-x-16 gap-y-16 sm:mt-28 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <section aria-labelledby="decisions">
          <h2 id="decisions" className={h2}>Decisions</h2>
          <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {project.decisions.map((d) => (
              <div key={d.title}>
                <h3 className="text-xl leading-snug font-semibold tracking-[-0.01em] text-balance">{d.title}</h3>
                <p className="mt-2 text-muted"><Rich text={d.body} /></p>
              </div>
            ))}
          </div>
        </section>
        <aside className="flex flex-col gap-10 lg:border-l lg:border-rule lg:pl-10">
          <section aria-labelledby="limits">
            <h2 id="limits" className="text-xl font-semibold tracking-[-0.01em]">What it doesn’t do</h2>
            <ul className="mt-3 flex flex-col gap-3 text-[0.98rem] text-muted">{project.limits.map((l) => <li key={l}>{l}</li>)}</ul>
          </section>
          <section aria-labelledby="stack">
            <h2 id="stack" className="text-xl font-semibold tracking-[-0.01em]">Built with</h2>
            <p className="mt-3 text-[0.98rem] text-muted">{project.stack.join(", ")}.</p>
            {project.tests && <p className="mt-3 text-[0.98rem] text-muted">{project.tests}</p>}
          </section>
        </aside>
      </div>

      <nav aria-label="More projects" className="wrap mt-24">
        <div className="grid border-t border-rule sm:grid-cols-2">
        {around.map(([label, p], i) => (
          <Link key={label} href={`/work/${p.slug}`} className={`group py-8 ${i === 1 ? "max-sm:border-t sm:border-l sm:pl-10 sm:text-right" : "sm:pr-10"} border-rule`}>
            <span className="text-muted">{label}</span>
            <span className="wide mt-1 block text-2xl transition-colors group-hover:text-accent sm:text-[2rem]">{p.name}</span>
            <span className="mt-1.5 block text-muted">{p.metric.value} {p.metric.label}.</span>
          </Link>
        ))}
        </div>
      </nav>
    </article>
  );
}
