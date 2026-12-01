// agent-builds-a-game — entry for the make.fun bounty
// "post-x-the-agent-builds-a-game-from-20261201-0800".
//
// The post itself is the entry: a short video of an AI coding agent building
// a tiny browser game from one prompt, posted on X. This program reads
// POST.json from the repository root, checks it names one real X post
// address (a status URL, not the starter placeholder), and copies it into
// the harness output directory, where the grader picks it up.
//
// Node 22, standard library only: no network access, no clock, and no
// writes outside the output directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POST.json"), "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  throw new Error("POST.json at the repository root is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POST.json must be an object with a url field");
}

const url = (parsed as { url?: unknown }).url;
const statusPattern = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;
if (typeof url !== "string" || !statusPattern.test(url)) {
  throw new Error(
    `POST.json does not name a real X post address: ${String(url)}`,
  );
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "POST.json");
writeFileSync(outPath, JSON.stringify(parsed, null, 2) + "\n", "utf8");

// A missing or empty output would grade as an empty entry, so confirm the
// copy is on disk before exiting.
const written = readFileSync(outPath, "utf8");
if (!written.includes("/status/")) {
  throw new Error(`wrote nothing usable to ${outPath}`);
}

console.log(`post handed in: ${url}`);
