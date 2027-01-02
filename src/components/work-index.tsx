"use client";

import { AnimatePresence, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Rich } from "@/components/project-parts";
import type { GroupId, groups as allGroups, Project } from "@/content/projects";

/** What the list needs. The case studies stay on the server. */
export type Item = Pick<Project, "slug" | "name" | "tagline" | "group" | "kind" | "metric" | "proof" | "stack" | "image" | "links" | "offline">;
type Filter = GroupId | "all";
/** The moving parts arrive after the page. The list works without them. */
const features = () => import("@/lib/motion-features").then((module) => module.default);

function Details({ item }: { item: Item }) {
  return (
    <>
      <p className="text-[1.02rem]">
        <span className="font-semibold">Check it yourself.</span> <Rich text={item.proof} />
      </p>
      <p className="mt-3 text-[0.92rem] text-muted">{item.stack.join(", ")}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        {item.offline ? (
          <span className="text-stop">Live demo offline right now</span>
        ) : (
          <a href={item.links.live} className="button button-main">
            Open live<span className="sr-only"> site of {item.name}</span>
          </a>
        )}
        <Link href={`/work/${item.slug}`} className="link font-medium">
          Case study<span className="sr-only"> of {item.name}</span>
        </Link>
        <a href={item.links.code} className="link">
          Code<span className="sr-only"> of {item.name}</span>
        </a>
      </div>
    </>
  );
}

/** All projects as one list with the result of each in front. Wide screens show the chosen one beside it, phones open it in place. */
export function WorkIndex({ groups, items }: { groups: typeof allGroups; items: Item[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState(items[0]!.slug);
  /** The picture on top. It changes when the next one has arrived, so the frame is never empty. */
  const [front, setFront] = useState(items[0]!.slug);
  const [open, setOpen] = useState<string | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const pointing = useRef(false);
  const wanted = useRef(items[0]!.slug);
  const loaded = useRef(new Set<string>());

  const shown = groups.filter((group) => filter === "all" || filter === group.id).map((group) => ({ ...group, items: items.filter((item) => item.group === group.id) }));
  const order = shown.flatMap((group) => group.items);
  const at = Math.max(0, order.findIndex((item) => item.slug === active));
  const current = order[at]!;
  const near = new Set([...[at - 1, at, at + 1].map((index) => order[index]?.slug), front]);

  function show(slug: string) {
    wanted.current = slug;
    setActive(slug);
    if (loaded.current.has(slug)) setFront(slug);
  }
  function arrived(slug: string) {
    loaded.current.add(slug);
    if (wanted.current === slug) setFront(slug);
  }

  // While nobody points at a row, the one in the middle of the screen is the chosen one.
  useEffect(() => {
    const rows = list.current?.querySelectorAll<HTMLElement>("[data-slug]");
    if (!rows || !matchMedia("(min-width: 64rem)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting && !pointing.current) show((entry.target as HTMLElement).dataset.slug!);
    }, { rootMargin: "-38% 0px -58% 0px" });
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [filter]);

  function choose(next: Filter) {
    setFilter(next);
    setOpen(null);
    show(items.find((item) => next === "all" || item.group === next)!.slug);
  }
  const filters: [Filter, string, number][] = [["all", "All", items.length], ...groups.map((group): [Filter, string, number] => [group.id, group.name, items.filter((item) => item.group === group.id).length])];

  return (
    <LazyMotion features={features} strict>
    <MotionConfig reducedMotion="user" transition={{ duration: 0.28, ease: [0.3, 0.7, 0.2, 1] }}>
      <fieldset className="-mx-1 flex flex-wrap gap-1">
        <legend className="sr-only">Show projects</legend>
        {filters.map(([value, name, count]) => (
          <label key={value} className="relative cursor-pointer rounded-lg px-3.5 py-2 text-[0.95rem] text-muted transition-colors hover:text-ink has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-accent">
            <input type="radio" name="group" className="sr-only" checked={filter === value} onChange={() => choose(value)} />
            {filter === value && <m.span layoutId="filter" className="absolute inset-0 rounded-lg bg-raised" />}
            <span className="relative">
              {name} <span className="tabular-nums opacity-70">{count}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="mt-8 grid gap-x-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)]">
        <div ref={list} onPointerEnter={(event) => { pointing.current = event.pointerType === "mouse"; }} onPointerLeave={() => { pointing.current = false; }}>
          {shown.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`} className="mb-12 last:mb-0">
              <h3 id={`group-${group.id}`} className="text-xl font-semibold tracking-[-0.01em]">{group.name}</h3>
              <p className="mt-1 mb-4 max-w-[52ch] text-muted">{group.text}</p>
              <ul>
                {group.items.map((item) => {
                  const chosen = item.slug === current.slug;
                  const opened = open === item.slug;
                  return (
                    <li key={item.slug} id={item.slug} data-slug={item.slug} className="relative border-t border-rule last:border-b" onPointerEnter={(event) => { if (event.pointerType === "mouse") show(item.slug); }}>
                      {chosen && <m.span layoutId="chosen" aria-hidden className="absolute -inset-y-px -left-4 w-[3px] rounded-full bg-accent max-lg:hidden" />}
                      <div className="relative grid gap-x-6 gap-y-1 py-4 pr-9 sm:grid-cols-[11.5rem_minmax(0,1fr)] sm:py-5 lg:pr-0">
                        <div className="max-sm:mb-1.5">
                          <h4 className="text-[1.1rem] leading-snug font-semibold">{item.name}</h4>
                          <p className="text-[0.95rem] leading-snug text-muted">{item.kind}</p>
                        </div>
                        <div>
                          <p className={`wide text-[1.65rem] transition-colors duration-200 ${chosen ? "lg:text-accent" : ""} ${opened ? "max-lg:text-accent" : ""}`}>{item.metric.value}</p>
                          <p className="mt-1 text-[0.98rem] leading-snug text-muted">{item.metric.label}.</p>
                        </div>
                        <Link href={`/work/${item.slug}`} aria-label={`${item.name}, case study`} onFocus={() => show(item.slug)} className="absolute inset-0 rounded-lg max-lg:hidden" />
                        <button type="button" aria-expanded={opened} aria-label={`${item.name}, details`} onClick={() => setOpen(opened ? null : item.slug)} className="absolute inset-0 rounded-lg lg:hidden">
                          <svg aria-hidden viewBox="0 0 16 16" className={`absolute top-6 right-1 size-4 text-muted transition-transform duration-300 ${opened ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m3 6 5 5 5-5" />
                          </svg>
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {opened && (
                          <m.div key="details" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden lg:hidden">
                            <div className="pb-7">
                              <p className="mb-4 text-lg leading-snug">{item.tagline}.</p>
                              <Link href={`/work/${item.slug}`} tabIndex={-1} aria-hidden className="mb-4 block overflow-hidden rounded-lg border border-rule">
                                <Image src={item.image.src} width={item.image.width} height={item.image.height} alt="" sizes="100vw" className="shot h-auto w-full" />
                              </Link>
                              <Details item={item} />
                            </div>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <div className="max-lg:hidden">
          <div className="sticky top-22">
            <Link href={`/work/${current.slug}`} tabIndex={-1} aria-hidden className="group relative block aspect-[16/10] overflow-hidden rounded-xl border border-rule bg-surface">
              {items.filter((item) => near.has(item.slug)).map((item) => (
                <Image key={item.slug} src={item.image.src} fill alt="" onLoad={() => arrived(item.slug)} sizes="(min-width: 84rem) 40rem, 48vw" className={`shot object-cover object-top transition-[opacity,scale] duration-300 group-hover:scale-[1.015] ${item.slug === front ? "opacity-100" : "opacity-0"}`} />
              ))}
            </Link>
            <div key={current.slug} className="swap mt-5">
              <p className="text-muted">{current.name}</p>
              <p className="mb-3 text-xl leading-snug font-semibold tracking-[-0.01em] text-balance">{current.tagline}.</p>
              <Details item={current} />
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
    </LazyMotion>
  );
}
