import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { groups, projects } from "@/content/projects";
import { broke } from "@/content/site";

const allText = (value: unknown): string => JSON.stringify(value);

describe("projects", () => {
  it("belong to one group each, and every group has some", () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
    expect(groups.reduce((sum, group) => sum + projects.filter((project) => project.group === group.id).length, 0)).toBe(projects.length);
    for (const group of groups) expect(projects.some((project) => project.group === group.id)).toBe(true);
  });
  it.each(projects.map((project) => [project.slug, project] as const))("%s: the numbers in the list stand in the case study", (_, { metric, kind, image, ...story }) => {
    // Words for small numbers count, because the texts spell them out.
    const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
    const text = allText({ ...story, image }).toLowerCase();
    for (const number of `${metric.value} ${metric.label}`.match(/\d[\d.,]*\d|\d/g) ?? []) {
      const found = text.includes(number) || (words[Number(number)] !== undefined && text.includes(words[Number(number)]!)) || (number === "0" && /never|no |nothing/.test(text)) || (number === "0.5" && text.includes("half a megabyte"));
      expect(found, `${number} is not in the case study`).toBe(true);
    }
    expect(kind.length).toBeLessThan(24);
    expect(existsSync(`public${image.src}`)).toBe(true);
  });
});

describe("what broke", () => {
  it.each(broke.map((bug) => [bug.title, bug] as const))("%s: comes from a case study", (_, bug) => {
    const project = projects.find((one) => one.slug === bug.slug);
    expect(project?.name).toBe(bug.project);
    for (const number of bug.body.match(/\$?\d+/g) ?? []) expect(allText(project)).toContain(number);
  });
});

describe("words that say nothing", () => {
  const files = ["src/app/page.tsx", "src/content/projects.ts", "src/content/site.ts", "src/content/cv.ts", "src/components/rush.tsx"];
  it.each(files)("%s has none of them", (file) => {
    expect(readFileSync(file, "utf8")).not.toMatch(/passionate|cutting-edge|seamless|leverag|robust|innovative|elevate your|delve|game-chang|state-of-the-art|unlock (your|the)|empower|results-driven|next-level|world-class|harness the|—/i);
  });
});
