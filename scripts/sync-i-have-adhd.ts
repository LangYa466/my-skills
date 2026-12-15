// Keep upstream changes reviewable without replacing the active rule.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const UPSTREAM = "https://raw.githubusercontent.com/ayghri/i-have-adhd/main";
const ROOT = join(import.meta.dir, "..");
const SNAPSHOTS = join(ROOT, "upstream");

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url}: ${res.status} ${res.statusText}`);
  return res.text();
}

const [skill, license] = await Promise.all([
  fetchText(`${UPSTREAM}/skills/i-have-adhd/SKILL.md`),
  fetchText(`${UPSTREAM}/LICENSE`),
]);
await mkdir(SNAPSHOTS, { recursive: true });
await writeFile(join(SNAPSHOTS, "i-have-adhd.md"), skill);
await writeFile(join(ROOT, "rules", "i-have-adhd.LICENSE"), license);
