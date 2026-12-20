import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

/** Renders `backticked` words as code, so statuses and identifiers read as what they are. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("`").map((part, i) =>
        i % 2 === 1 ? (
          <code key={i} className="whitespace-nowrap rounded-[3px] bg-ink/[0.06] px-1 py-px dark:bg-ink/10">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** The same text without backticks, for metadata and alt text. */
export const plain = (text: string) => text.replaceAll("`", "");

export function StackList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-[3px] border border-rule px-2 py-0.5 text-[0.8rem] leading-6 text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Evidence({ text, size = "md" }: { text: string; size?: "md" | "lg" }) {
  return (
    <figure className="border-l-[3px] border-accent pl-4 sm:pl-5">
      <figcaption className="text-sm text-muted">Evidence</figcaption>
      <p className={`mt-1 font-display font-medium leading-snug tracking-[-0.01em] ${size === "lg" ? "text-2xl sm:text-[1.9rem]" : "text-xl sm:text-[1.45rem]"}`}>
        <Rich text={text} />
      </p>
    </figure>
  );
}

export function ProjectLinks({ project, withCaseStudy }: { project: Project; withCaseStudy: boolean }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.95rem]">
      <li>
        <a href={project.links.live} className="inline-flex items-center rounded-full bg-accent px-4 py-2 font-medium text-accent-ink transition-opacity hover:opacity-90">
          Open live demo<span className="sr-only"> of {project.name}</span>
        </a>
      </li>
      <li>
        <a className="link" href={project.links.code}>
          Source code<span className="sr-only"> of {project.name}</span>
        </a>
      </li>
      <li>
        <a className="link" href={project.links.architecture}>
          {project.links.architectureLabel}
          <span className="sr-only"> of {project.name}</span>
        </a>
      </li>
      {withCaseStudy && (
        <li>
          <Link className="link font-medium" href={`/work/${project.slug}`}>
            Read the case study<span className="sr-only"> of {project.name}</span>
          </Link>
        </li>
      )}
    </ul>
  );
}

export function ProjectBlock({ project, priority }: { project: Project; priority: boolean }) {
  return (
    <article id={project.slug} aria-labelledby={`${project.slug}-title`} className="scroll-mt-8 border-t border-rule py-14 sm:py-20">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div>
            <h3 id={`${project.slug}-title`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
              <Link href={`/work/${project.slug}`} className="hover:text-accent">
                {project.name}
              </Link>
            </h3>
            <p className="mt-2 text-lg text-muted">{project.tagline}.</p>
          </div>
          <Evidence text={project.proof} />
          <ProjectLinks project={project} withCaseStudy />
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <Link href={`/work/${project.slug}`} className="group block overflow-hidden rounded-md border border-rule bg-surface" tabIndex={-1} aria-hidden>
            <Image
              src={project.image.src}
              width={project.image.width}
              height={project.image.height}
              alt=""
              priority={priority}
              sizes="(min-width: 1152px) 640px, (min-width: 1024px) 56vw, 100vw"
              className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </Link>
          <p className="sr-only">Screenshot: {project.image.alt}.</p>
          <ul className="flex flex-col gap-3">
            {project.highlights.map((h) => (
              <li key={h} className="grid grid-cols-[1rem_1fr] gap-2">
                <span aria-hidden className="mt-[0.7em] h-px w-3 bg-ink" />
                <span>
                  <Rich text={h} />
                </span>
              </li>
            ))}
          </ul>
          <StackList items={project.stack} label={`${project.name} is built with`} />
        </div>
      </div>
    </article>
  );
}
