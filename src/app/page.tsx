import Image from "next/image";
import Link from "next/link";
import { ProjectBlock, Rich } from "@/components/project-block";
import { Container } from "@/components/site-chrome";
import { otherWork, projects } from "@/content/projects";
import { awsCertification, certifications, education, experience, person, publications, siteUrl, skills } from "@/content/site";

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

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <Container className="pb-16 pt-16 sm:pb-24 sm:pt-24">
        <h1 className="max-w-[17ch] text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.75rem]">
          I build web apps that stay correct when hundreds of people click at once.
        </h1>
        <p className="mt-8 max-w-[62ch] text-lg text-muted sm:text-xl">
          I’m Andi, a full-stack engineer in Yogyakarta, Indonesia, and an AWS Certified Solutions Architect – Associate. I work in TypeScript, Node.js and PostgreSQL, and I’m strongest in the
          parts where a mistake costs money: concurrency, payments and access control.
        </p>
        <p className="mt-4 max-w-[62ch] text-lg text-muted sm:text-xl">
          I also do research on human mobility data. From my master’s studies at Universitas Gadjah Mada comes a{" "}
          <a className="link text-ink" href="#publication">
            method published at ICITEE 2026
          </a>
          , and on my own I built three tools with public code,{" "}
          <Link className="link text-ink" href="/work/chronomove">
            ChronoMove
          </Link>
          ,{" "}
          <Link className="link text-ink" href="/work/synthmove">
            SynthMove-ETH
          </Link>{" "}
          and{" "}
          <Link className="link text-ink" href="/work/cognipath">
            CogniPath-ETH
          </Link>
          .
        </p>

        <div className="mt-8 flex max-w-[62ch] gap-3">
          <span aria-hidden className="relative mt-[0.55rem] flex size-2.5 shrink-0">
            <span className="absolute inset-0 animate-ping rounded-full bg-live opacity-40 motion-reduce:hidden" />
            <span className="relative size-2.5 rounded-full bg-live" />
          </span>
          <p>
            <span className="font-medium">Open to remote roles and freelance projects.</span>{" "}
            <span className="text-muted">
              UTC+7 means the same working day as Singapore, and my early morning overlaps the US Pacific afternoon.
            </span>
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={`mailto:${person.email}`} className="rounded-full bg-ink px-5 py-2.5 font-medium text-paper transition-opacity hover:opacity-85">
            Email me
          </a>
          <Link href="/cv" className="rounded-full border border-ink px-5 py-2.5 font-medium transition-colors hover:bg-ink hover:text-paper">
            Read my CV
          </Link>
          <a className="link" href={person.github}>
            GitHub
          </a>
          <a className="link" href={person.linkedin}>
            LinkedIn
          </a>
        </div>
      </Container>

      <section id="work" aria-labelledby="work-title" className="scroll-mt-4">
        <Container>
          <div className="grid gap-x-12 gap-y-6 border-t border-ink pt-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="work-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Selected work
              </h2>
              <p className="mt-3 max-w-[46ch] text-muted">
                Twenty-three projects from 2026. Each one runs live with a demo that needs no sign-up, has its source on GitHub, and names one piece of evidence you
                can check.
              </p>
            </div>
            <nav aria-label="Projects" className="lg:col-span-7">
              <ul className="divide-y divide-rule border-y border-rule">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <a href={`#${p.slug}`} className="group grid gap-0.5 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                      <span className="font-display text-lg font-semibold group-hover:text-accent">{p.name}</span>
                      <span className="text-muted">{p.tagline}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-6">
            {projects.map((p, i) => (
              <ProjectBlock key={p.slug} project={p} priority={i === 0} />
            ))}
          </div>

          <div className="border-t border-rule py-14">
            <h3 className="text-2xl font-semibold tracking-tight">Earlier work</h3>
            <p className="mt-2 max-w-[60ch] text-muted">Coursework, research and bootcamp projects from 2025 and 2026.</p>
            <ul className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {otherWork.map((w) => (
                <li key={w.name} className="flex flex-col gap-2">
                  <h4 className="font-display text-xl font-semibold">{w.name}</h4>
                  <p className="text-[0.97rem]">
                    <Rich text={w.detail} />
                  </p>
                  <p className="text-sm text-muted">{w.stack}</p>
                  <p className="flex gap-5 text-[0.95rem]">
                    {w.live && (
                      <a className="link" href={w.live}>
                        Live demo<span className="sr-only"> of {w.name}</span>
                      </a>
                    )}
                    <a className="link" href={w.code}>
                      Source code<span className="sr-only"> of {w.name}</span>
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="process-title" className="border-y border-rule bg-surface">
        <Container className="grid gap-x-12 gap-y-6 py-16 sm:py-20 lg:grid-cols-12">
          <h2 id="process-title" className="text-3xl font-semibold tracking-tight sm:text-4xl lg:col-span-5">
            How I work
          </h2>
          <div className="flex max-w-[64ch] flex-col gap-4 lg:col-span-7">
            <p>
              I build with an AI coding assistant, and I treat what it writes the way I’d treat a colleague’s pull request: I read it, question it, and
              keep it only when tests against a real PostgreSQL and Redis say it works.
            </p>
            <p>
              I let the database enforce rules that must never break, such as no double bookings, no overselling and no rows from another customer,
              instead of trusting every code path to remember them.
            </p>
            <p>
              Each README records the decisions behind the code and where the result differs from the original spec, with the reason. I’m happy to walk
              through any of them on a call.
            </p>
          </div>
        </Container>
      </section>

      <section id="about" aria-labelledby="about-title" className="scroll-mt-4">
        <Container className="pt-16 sm:pt-24">
          <h2 id="about-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Skills and background
          </h2>

          <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="text-lg font-semibold">{s.group}</h3>
                <ul className="mt-3 flex flex-col gap-1.5 text-muted">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-x-12 gap-y-12 border-t border-rule pt-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="text-2xl font-semibold tracking-tight">Experience</h3>
              <ol className="mt-6 flex flex-col gap-8">
                {experience.map((e) => (
                  <li key={e.title}>
                    <p className="font-semibold">{e.title}</p>
                    <p className="text-muted">
                      {e.org}, {e.place}. {e.period}.
                    </p>
                    <ul className="mt-2 flex flex-col gap-1">
                      {e.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              <h3 id="publication" className="mt-12 scroll-mt-8 text-2xl font-semibold tracking-tight">
                Publication
              </h3>
              <ul className="mt-6 flex flex-col gap-6">
                {publications.map((p) => (
                  <li key={p.doi} className="max-w-[62ch]">
                    <p className="font-semibold">{p.title}</p>
                    <p className="mt-1">{p.authors}</p>
                    <p className="text-muted">{p.venue}.</p>
                    <a className="link mt-1 inline-block break-all text-[0.95rem]" href={`https://doi.org/${p.doi}`}>
                      doi.org/{p.doi}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <h3 className="text-2xl font-semibold tracking-tight">Education</h3>
              <ul className="mt-6 flex flex-col gap-5">
                {education.map((e) => (
                  <li key={e.degree}>
                    <p className="font-semibold">{e.degree}</p>
                    <p className="text-muted">
                      {e.school}, {e.period}.
                    </p>
                  </li>
                ))}
              </ul>

              <h3 className="mt-12 text-2xl font-semibold tracking-tight">Certifications</h3>
              <div className="mt-6 flex items-center gap-5">
                <Image src={awsCertification.badge.src} width={awsCertification.badge.width} height={awsCertification.badge.height} alt="" className="h-auto w-[5.5rem] shrink-0" />
                <div>
                  <p className="font-semibold">{awsCertification.name}</p>
                  <p className="text-[0.95rem] text-muted">
                    {awsCertification.issuer}, {awsCertification.period}.
                  </p>
                  <a className="link mt-1 inline-block text-[0.95rem]" href={awsCertification.verify}>
                    Verify on Credly
                  </a>
                </div>
              </div>
              <dl className="mt-8 flex flex-col gap-5">
                {certifications.map((c) => (
                  <div key={c.issuer}>
                    <dt className="font-medium">{c.issuer}</dt>
                    {c.items.map((item) => (
                      <dd key={item.name} className="mt-1 flex justify-between gap-4 text-[0.95rem] text-muted">
                        <span>{item.name}</span>
                        <span className="shrink-0 whitespace-nowrap">{item.date}</span>
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section id="contact" aria-labelledby="contact-title">
        <Container className="mt-24">
          <div className="border-t border-ink pt-14">
          <h2 id="contact-title" className="max-w-[24ch] text-3xl font-semibold tracking-tight sm:text-4xl">
            Building something that has to hold up under load? Tell me about it.
          </h2>
          <a
            href={`mailto:${person.email}`}
            className="mt-8 inline-block break-all font-display text-[1.65rem] font-semibold tracking-tight text-accent underline decoration-2 underline-offset-[0.18em] sm:text-5xl"
          >
            {person.email}
          </a>
          </div>
        </Container>
      </section>
    </>
  );
}
