import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { person } from "@/content/site";
import { GATE, rush } from "@/lib/rush";

export const alt = `${person.name}: I build software, then I try to break it.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The finished simulation of the first screen, as one picture. */
function trails(): string {
  const { requests } = rush(7, true);
  const line = (d: string, stroke: string, width: number, opacity: number) => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}"/>`;
  const body = requests.map(({ way, after, outcome, end }) =>
    outcome === "AWAY" ? line(way, "#a9dfe4", 1.1, 0.34) + line(after, "#ff6a55", 1.1, 0.4)
    : line(way, "#ffb238", 9, 0.13) + line(after, "#ffb238", 9, 0.13) + line(way, "#ffb238", 2.2, 1) + line(after, "#ffb238", 2.2, 1) + `<circle cx="${end[0]}" cy="${end[1]}" r="5.5" fill="#ffb238" stroke="none"/>`,
  ).join("");
  const gate = `M${GATE.x} ${GATE.y - 74}V${GATE.y - GATE.gap}M${GATE.x} ${GATE.y + GATE.gap}V${GATE.y + 74}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="140 0 1200 360" width="1200" height="360" fill="none" stroke-linecap="round">${body}${line(gate, "#e9f3f2", 3, 1)}</svg>`;
}

/** Rendered once at build time: the card that a link shows on LinkedIn, Slack or X. */
export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "src/fonts/night-sans-wide-600.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#071a21", color: "#e9f3f2", fontFamily: "Night" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "46px 64px 0" }}>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.04, letterSpacing: "-0.04em" }}>I build software,</div>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.04, letterSpacing: "-0.04em" }}>then I try to break it.</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 27, letterSpacing: "-0.01em", color: "#93adb5" }}>{`${person.name}, ${person.role}`}</div>
        </div>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={`data:image/svg+xml;base64,${Buffer.from(trails()).toString("base64")}`} width={1200} height={360} style={{ marginTop: 14 }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Night", data: font, weight: 600, style: "normal" }] },
  );
}
