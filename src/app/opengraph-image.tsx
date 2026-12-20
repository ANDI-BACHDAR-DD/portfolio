import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { person } from "@/content/site";

export const alt = `${person.name}, ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Rendered once at build time: the card a link preview shows on LinkedIn, Slack or X. */
export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-600-normal.woff"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f4f5f0", color: "#15181a", padding: "72px 80px", fontFamily: "Bricolage" }}>
        <div style={{ display: "flex", fontSize: 34, color: "#565c63" }}>{person.name}</div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.04, letterSpacing: "-0.03em", maxWidth: 1000 }}>
          I build web apps that stay correct when hundreds of people click at once.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, color: "#565c63" }}>
          <div style={{ width: 16, height: 16, borderRadius: 999, background: "#1e8a4c" }} />
          Full-stack engineer, open to remote and freelance work
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Bricolage", data: font, weight: 600, style: "normal" }] },
  );
}
