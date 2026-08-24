import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const contentDir = path.join(root, "content", "projects");
const dataDir = path.join(root, "data");
const outputPath = path.join(dataDir, "projects.json");

const files = (await fs.readdir(contentDir))
  .filter((file) => file.endsWith(".json"))
  .sort();

const projects = [];

for (const file of files) {
  const fullPath = path.join(contentDir, file);
  const raw = await fs.readFile(fullPath, "utf8");
  const project = JSON.parse(raw);

  const required = ["id", "week", "title", "category", "skills", "screenshots"];
  const missing = required.filter((key) => project[key] === undefined);
  if (missing.length) {
    throw new Error(`${file} is missing required fields: ${missing.join(", ")}`);
  }

  projects.push(project);
}

projects.sort((a, b) => a.week - b.week);

await fs.mkdir(dataDir, { recursive: true });
await fs.writeFile(
  outputPath,
  `${JSON.stringify({ generatedAt: new Date().toISOString(), projects }, null, 2)}\n`,
  "utf8",
);

console.log(`Generated data/projects.json with ${projects.length} projects.`);
