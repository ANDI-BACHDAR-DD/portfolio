// Prints /cv and /cv/id to the two PDF files that the site offers. Needs a build first, and once: npx playwright install chromium
import { spawn } from "node:child_process";
import { statSync } from "node:fs";
import { chromium } from "playwright";

const PORT = 3417;
const PHONE = "+62 822-1966-2839";
const server = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
try {
  for (let i = 0; ; i++) {
    if (await fetch(`http://localhost:${PORT}/cv`).then((r) => r.ok, () => false)) break;
    if (i > 60) throw new Error("The site did not start. Run npm run build first.");
    await new Promise((r) => setTimeout(r, 250));
  }
  const browser = await chromium.launch();
  for (const [path, file] of [["/cv", "andi-bachdar-dd-cv-en.pdf"], ["/cv/id", "andi-bachdar-dd-cv-id.pdf"]]) {
    const page = await browser.newPage();
    await page.goto(`http://localhost:${PORT}${path}`, { waitUntil: "networkidle" });
    await page.evaluate((phone) => {
      const item = document.getElementById("cv-phone");
      if (!item) throw new Error("There is no place for the phone number.");
      item.textContent = phone;
      item.classList.remove("hidden");
      return document.fonts.ready.then(() => undefined);
    }, PHONE);
    const pdf = await page.pdf({ path: `public/${file}`, preferCSSPageSize: true, printBackground: true, tagged: true });
    const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
    console.log(`${file}: ${pages} pages, ${Math.round(statSync(`public/${file}`).size / 1024)} kB`);
    if (pages !== 2) process.exitCode = 1;
    await page.close();
  }
  await browser.close();
} finally {
  server.kill();
}
