import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Evidence, ProjectLinks, Rich, StackList } from "@/components/project-block";
import { Container } from "@/components/site-chrome";
import { findProject, projects } from "@/content/projects";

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

export default async function CaseStudy({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length]!;

  return (
    <article aria-labelledby="title">
      <Container className="pt-10 sm:pt-14">
        <Link href={`/#${project.slug}`} className="link text-muted">
          All work
        </Link>

        <header className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 id="title" className="text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-7xl">
              {project.name}
            </h1>
            <p className="mt-4 text-xl text-muted sm:text-2xl">{project.tagline}.</p>
            <p className="mt-6 max-w-[62ch] text-lg">{project.summary}</p>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-5">
            <Evidence text={project.proof} size="lg" />
          </div>
        </header>

        <div className="mt-10">
          <ProjectLinks project={project} withCaseStudy={false} />
        </div>

        <figure className="mt-10">
          <div className="overflow-hidden rounded-md border border-rule bg-surface">
            <Image
              src={project.image.src}
              width={project.image.width}
              height={project.image.height}
              alt={project.image.alt}
              priority
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted">{project.image.alt}. Screenshot from the live demo.</figcaption>
        </figure>

        <div className="mt-16 grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <section aria-labelledby="decisions" className="lg:col-span-8">
            <h2 id="decisions" className="text-3xl font-semibold tracking-tight">
              Decisions that matter
            </h2>
            <div className="mt-8 flex flex-col gap-9">
              {project.decisions.map((d) => (
                <div key={d.title} className="max-w-[66ch]">
                  <h3 className="text-xl font-semibold">{d.title}</h3>
                  <p className="mt-2">
                    <Rich text={d.body} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          <aside className="flex flex-col gap-12 lg:col-span-4">
            <section aria-labelledby="try">
              <h2 id="try" className="text-2xl font-semibold tracking-tight">
                Try it in two minutes
              </h2>
              <ol className="mt-5 flex list-decimal flex-col gap-3 pl-5 marker:font-display marker:font-semibold marker:text-accent">
                {project.tryIt.map((step) => (
                  <li key={step} className="pl-1">
                    <Rich text={step} />
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="stack">
              <h2 id="stack" className="text-2xl font-semibold tracking-tight">
                Built with
              </h2>
              <div className="mt-5">
                <StackList items={project.stack} label={`${project.name} is built with`} />
              </div>
              {project.tests && <p className="mt-5 text-muted">{project.tests}</p>}
            </section>

            <section aria-labelledby="limits">
              <h2 id="limits" className="text-2xl font-semibold tracking-tight">
                Known limits
              </h2>
              <ul className="mt-5 flex flex-col gap-2 text-muted">
                {project.limits.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        <nav aria-label="Next project" className="mt-20 border-t border-ink pt-8">
          <Link href={`/work/${next.slug}`} className="group inline-block">
            <span className="text-muted">Next project</span>
            <span className="mt-1 block font-display text-3xl font-semibold tracking-tight group-hover:text-accent sm:text-4xl">{next.name}</span>
            <span className="mt-1 block text-muted">{next.tagline}.</span>
          </Link>
        </nav>
      </Container>
    </article>
  );
}
