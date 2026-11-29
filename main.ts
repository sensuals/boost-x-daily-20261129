// Boost X Daily 29 Nov — entry program (Node 22, standard library only).
//
// The entry itself is the posts on X: up to 4 of our own posts from one
// public account, each quoting or directly replying to a different post of
// @makefunai, each carrying make.fun (or @makefunai) and our play code.
// POSTS.json at the repository root names those posts, and this program's
// only job is to hand that file to the grader untouched: it reads
// POSTS.json from the repository and writes the exact same bytes to
// /output/POSTS.json. No network, no clock, no files outside the repo,
// no output on success — run it twice and the bytes are identical.
//
// Local run (the way the grader runs it):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const SOURCE_PATH = join(BOT_DIR, "POSTS.json");
const TARGET_PATH = join(OUTPUT_DIR, "POSTS.json");

let payload: Buffer;
try {
  payload = readFileSync(SOURCE_PATH);
} catch (error) {
  console.error(`cannot read ${SOURCE_PATH}: ${(error as Error).message}`);
  process.exit(1);
}

// Refuse to hand over a file that is not the shape the gate expects:
// a JSON object with a "posts" list of 1 to 4 X post addresses.
let parsed: unknown;
try {
  parsed = JSON.parse(payload.toString("utf8"));
} catch {
  console.error("POSTS.json is not valid JSON");
  process.exit(1);
}

const isPostList =
  typeof parsed === "object" &&
  parsed !== null &&
  Array.isArray((parsed as { posts?: unknown }).posts) &&
  ((parsed as { posts: unknown[] }).posts.length >= 1) &&
  ((parsed as { posts: unknown[] }).posts.length <= 4) &&
  (parsed as { posts: unknown[] }).posts.every(
    (item) => typeof item === "string" && /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/(?:[^/]+\/status\/\d+|i\/web\/status\/\d+)/.test(item),
  );

if (!isPostList) {
  console.error('POSTS.json must be {"posts": ["https://x.com/<handle>/status/<id>", ...]} with 1 to 4 entries');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(TARGET_PATH, payload);
