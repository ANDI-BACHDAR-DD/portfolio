import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CopyEmail } from "@/components/copy-email";
import { Rich } from "@/components/project-parts";
import { Rush } from "@/components/rush";
import { WorkIndex } from "@/components/work-index";
import { findProject, groups, otherWork, projects, type Project } from "@/content/projects";
import { awsCertification, broke, certifications, education, experience, person, publications, siteUrl, skills } from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  email: `mailto:${person.email}`,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Yogyakarta", addressCountry: "ID" },
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  sameAs: [person.github, person.linkedin],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: awsCertification.name,
    url: awsCertification.verify,
    credentialCategory: "certification",
    recognizedBy: { "@type": "Organization", name: awsCertification.issuer },
    validFrom: awsCertification.issued,
    expires: awsCertification.expires,
  },
};

const mail = `mailto:${person.email}`;
const paper = publications[0]!;
const offline = projects.filter((one) => one.offline);
const project = (slug: string): Project => {
  const found = findProject(slug);
  if (!found) throw new Error(`There is no project called ${slug}.`);
  return found;
};

const facts: [string, ReactNode][] = [
  ["Studies", "Master of IT, Universitas Gadjah Mada"],
  ["Certified", "AWS Solutions Architect – Associate"],
  ["Published", "First author at ICITEE 2026"],
  ["Open to", "Remote roles, freelance, research"],
];

/** A screenshot that leads to its case study. */
function Shot({ slug, caption, className = "", sizes, cover = false }: { slug: string; caption?: string; className?: string; sizes: string; cover?: boolean }) {
  const { name, image } = project(slug);
  return (
    <figure className={className}>
      <Link href={`/work/${slug}`} className={`group block overflow-hidden rounded-xl border border-rule bg-surface ${cover ? "h-full" : ""}`}>
        <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes={sizes} className={`shot w-full transition-[scale] duration-500 ease-out group-hover:scale-[1.02] ${cover ? "h-full object-cover object-left" : "h-auto"}`} />
      </Link>
      {caption && (
        <figcaption className="mt-2.5 text-[0.95rem] leading-snug text-muted">
          <span className="text-ink">{name}.</span> {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Way({ reader, title, children, actions }: { reader: string; title: string; children: ReactNode; actions: ReactNode }) {
  return (
    <div>
      <p className="text-accent">{reader}</p>
      <h3 className="wide mt-3 text-[1.9rem] sm:text-[2.5rem]">{title}</h3>
      <div className="mt-5 flex max-w-[56ch] flex-col gap-4 text-lg text-muted">{children}</div>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>
    </div>
  );
}

const h2 = "wide text-[2.3rem] sm:text-[3.4rem]";
const deceng = projects.filter((p) => p.group === "deceng");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <section aria-labelledby="hello" className="overflow-hidden border-b border-rule pt-10 pb-9 sm:pt-12">
        <div className="wrap">
          <h1 id="hello" className="wide text-[clamp(2.35rem,6.4vw,5.75rem)] tracking-[-0.045em]">
            I build software, <br className="max-sm:hidden" />
            then I try to break it.
          </h1>
          <div className="mt-7 grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_27rem]">
            <div>
              <p className="max-w-[60ch] text-lg sm:text-xl">
                I’m Andi Bachdar, a full-stack engineer and mobility researcher in Yogyakarta, Indonesia. I work where a mistake costs money or trust: payments, bookings, access
                rights, and the numbers in a paper.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#work" className="button button-main">See all {projects.length} projects</a>
                <Link href="/cv" className="button button-quiet">Read my CV</Link>
              </div>
            </div>
            <dl className="grid content-start gap-y-2.5 text-[0.98rem] lg:pt-1">
              {facts.map(([term, text]) => (
                <div key={term} className="grid grid-cols-[4.75rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
                  <dt className="text-muted">{term}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <Rush live={project("racegate").offline ? undefined : project("racegate").links.live} />
      </section>

      <section aria-labelledby="start" className="wrap flex flex-col gap-24 pt-20 sm:gap-32 sm:pt-28">
        <h2 id="start" className="sr-only">Where to start</h2>

        <div className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <Way
            reader="If you are hiring"
            title="Ten hidden attacks on an AI agent. All ten stopped."
            actions={
              <>
                <Link href="/work/traceeval" className="button button-main">Read the case study</Link>
                <Link href="/cv" className="link">CV, two pages</Link>
              </>
            }
          >
            <p>
              TraceEval Studio lets AI agents use real tools, such as paying a refund, and holds every risky call until a person says yes. I hid ten malicious instructions in what those
              tools return. In a live run on 24 December 2026, none got through.
            </p>
            <p>
              For payments and load, open <Link href="/work/racegate" className="link text-ink">RaceGate</Link>, <Link href="/work/slotpay-pos" className="link text-ink">SlotPay POS</Link> and{" "}
              <Link href="/work/pulselake" className="link text-ink">PulseLake</Link>.
            </p>
          </Way>
          <Shot slug="traceeval" sizes="(min-width: 64rem) 44rem, 100vw" />
        </div>

        <div className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 max-lg:order-last">
            <Shot slug="chronomove" className="col-span-2" sizes="(min-width: 64rem) 44rem, 100vw" />
            <Shot slug="synthmove" caption="Close a bridge in Zurich and see who pays for it." sizes="(min-width: 64rem) 22rem, 50vw" />
            <Shot slug="cognipath" caption="Evacuate people who only know what they can see." sizes="(min-width: 64rem) 22rem, 50vw" />
          </div>
          <Way
            reader="If you do research"
            title="My published method lost to a straight line. I wrote a better one."
            actions={
              <>
                <Link href="/work/chronomove" className="button button-main">See the benchmark</Link>
                <a href={`https://doi.org/${paper.doi}`} className="link">Paper at ICITEE 2026</a>
              </>
            }
          >
            <p>
              On recorded GPS tracks, the algorithm from my ICITEE 2026 paper did worse than simply connecting the dots. I left it in the benchmark and published the result.
            </p>
            <p>
              Its successor, ACGI‑2, cuts that error by 46.8%. On {(12418).toLocaleString("en-US")} gaps from 91 people it was not tuned on, it is off by 232.7 m on average. Map matching is off by 241.2 m.
            </p>
          </Way>
        </div>

        <div className="grid gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center">
          <Way
            reader="If you need something built"
            title="Nine apps for ordinary trouble: pills, contracts, lost trails."
            actions={<a href={mail} className="button button-main">Tell me what you need</a>}
          >
            <p>
              The Deceng apps check a parent’s medicines, flag unfair contract clauses and lead hikers back to the trail. I took each one from an idea to a live site: interface, database,
              tests and deployment.
            </p>
            <p>
              {deceng.map((p, i) => (
                <span key={p.slug}>
                  {i > 0 && (i === deceng.length - 1 ? " and " : ", ")}
                  <Link href={`/work/${p.slug}`} className="link text-ink">{p.name.replace("Deceng ", "")}</Link>
                </span>
              ))}
              .
            </p>
          </Way>
          <div className="grid grid-cols-[1.55fr_1fr] gap-4">
            <Shot slug="deceng-kompas" cover className="row-span-2" sizes="(min-width: 64rem) 28rem, 60vw" />
            <Shot slug="deceng-obat" sizes="(min-width: 64rem) 18rem, 40vw" />
            <Shot slug="deceng-pasal" sizes="(min-width: 64rem) 18rem, 40vw" />
          </div>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="wrap pt-28 sm:pt-40">
        <div className="mb-10 grid gap-x-14 gap-y-4 lg:grid-cols-2 lg:items-end">
          <h2 id="work-title" className={h2}>{projects.length} projects, one result each</h2>
          <p className="max-w-[54ch] text-lg text-muted">
            The code of each one is on GitHub, and you can try {offline.length > 0 ? `${projects.length - offline.length} of them` : "them all"} live without an account. Each number is something you can check yourself, and the case study says how.
          </p>
        </div>
        <WorkIndex groups={groups} items={projects.map(({ slug, name, tagline, group, kind, metric, proof, stack, image, links, offline }) => ({ slug, name, tagline, group, kind, metric, proof, stack, image, links, offline }))} />

        <div className="mt-20 grid gap-x-14 gap-y-8 border-t border-rule pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
          <h3 className="text-xl font-semibold tracking-[-0.01em]">From courses and the master’s degree</h3>
          <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {otherWork.map((w) => (
              <li key={w.name}>
                <h4 className="font-semibold">{w.name}</h4>
                <p className="mt-1 text-[0.98rem] text-muted"><Rich text={w.detail} /></p>
                <p className="mt-2 flex gap-5 text-[0.95rem]">
                  {w.live && <a className="link" href={w.live}>Open live<span className="sr-only"> site of {w.name}</span></a>}
                  <a className="link" href={w.code}>Code<span className="sr-only"> of {w.name}</span></a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="broke-title" className="mt-28 border-y border-rule bg-surface py-20 sm:mt-40 sm:py-28">
        <div className="wrap">
          <h2 id="broke-title" className={h2}>What broke</h2>
          <p className="mt-4 max-w-[54ch] text-lg text-muted">Five bugs from these projects, and what each one changed.</p>
          <ul className="mt-12">
            {broke.map((b) => (
              <li key={b.slug} className="grid gap-x-14 gap-y-3 border-t border-rule py-8 lg:grid-cols-2">
                <h3 className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance [overflow-wrap:anywhere]">{b.title}</h3>
                <div>
                  <p className="max-w-[60ch]">{b.body}</p>
                  <Link href={`/work/${b.slug}`} className="link mt-3 inline-block text-[0.95rem] text-muted hover:text-ink">{b.project}</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="background" aria-labelledby="background-title" className="wrap pt-24 sm:pt-32">
        <h2 id="background-title" className={h2}>Background</h2>

        <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div className="flex flex-col gap-14">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.01em]">Experience</h3>
              <ol className="mt-5 flex flex-col gap-8">
                {experience.map((e) => (
                  <li key={e.title}>
                    <p className="font-semibold">{e.title}</p>
                    <p className="text-muted">{e.org}, {e.place}. {e.period}</p>
                    <ul className="mt-2 flex flex-col gap-1">{e.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.01em]">Education</h3>
              <ul className="mt-5 flex flex-col gap-5">
                {education.map((e) => <li key={e.degree}><p className="font-semibold">{e.degree}</p><p className="text-muted">{e.school}, {e.period}</p></li>)}
              </ul>
            </div>
            <div id="publication">
              <h3 className="text-xl font-semibold tracking-[-0.01em]">Publication</h3>
              <p className="mt-5 font-semibold">{paper.title}</p>
              <p className="mt-1">{paper.authors}</p>
              <p className="text-muted">{paper.venue}</p>
              <a className="link mt-1 inline-block break-all" href={`https://doi.org/${paper.doi}`}>doi.org/{paper.doi}</a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold tracking-[-0.01em]">Certificates</h3>
            <div className="mt-5 flex items-center gap-5">
              <Image src={awsCertification.badge.src} width={awsCertification.badge.width} height={awsCertification.badge.height} alt="" className="h-auto w-[5.5rem] shrink-0" />
              <div>
                <p className="font-semibold">{awsCertification.name}</p>
                <p className="text-muted">{awsCertification.period}</p>
                <a className="link mt-1 inline-block" href={awsCertification.verify}>Verify on Credly</a>
              </div>
            </div>
            <dl className="mt-9 flex flex-col gap-5">
              {certifications.map((c) => (
                <div key={c.issuer}>
                  <dt className="font-semibold">{c.issuer}</dt>
                  {c.items.map((item) => <dd key={item.name} className="mt-1 flex justify-between gap-5 text-muted"><span>{item.name}</span><span className="shrink-0 whitespace-nowrap">{item.date}</span></dd>)}
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 border-t border-rule pt-12">
          <h3 className="text-xl font-semibold tracking-[-0.01em]">Tools I work with</h3>
          <div className="mt-6 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s) => <div key={s.group}><h4 className="font-semibold">{s.group}</h4><ul className="mt-2 flex flex-col gap-1.5 text-[0.98rem] leading-snug text-muted">{s.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}
          </div>
          <p className="mt-12 max-w-[68ch] text-lg">
            An AI assistant writes part of my code. I treat it like a colleague’s pull request: I read it, question it, and keep it only when tests against a real PostgreSQL and Redis pass.
            Rules that must never break, such as no double booking, live in the database.
          </p>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="wrap pt-28 sm:pt-40">
        <h2 id="contact-title" className="wide text-[clamp(2.3rem,6vw,5.25rem)]">Tell me what has to keep working.</h2>
        <p className="mt-6 max-w-[58ch] text-lg text-muted">
          I take remote roles and freelance projects, and I’m glad to talk about mobility research. Yogyakarta is one hour behind Singapore and, in winter, six ahead of Zurich.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={mail} className="text-[1.3rem] font-semibold break-all text-accent underline decoration-1 underline-offset-[0.22em] transition-[text-decoration-thickness] hover:decoration-2 sm:text-3xl">{person.email}</a>
          <CopyEmail email={person.email} />
        </div>
      </section>
    </>
  );
}
