import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Johnathan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");

const outDir = path.resolve("_qa");
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });

const pages = [
  ["desktop-home.png", "http://127.0.0.1:4173/", { width: 1440, height: 1100 }],
  ["desktop-project-week-05.png", "http://127.0.0.1:4173/#project/week-05", { width: 1440, height: 1100 }],
  ["mobile-home.png", "http://127.0.0.1:4173/", { width: 390, height: 1100 }]
];

for (const [file, url, viewport] of pages) {
  const page = await browser.newPage({ viewport });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(outDir, file), fullPage: true });
  await page.close();
}

await browser.close();
console.log(`Saved screenshots to ${outDir}`);
