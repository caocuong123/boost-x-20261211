// Entry program for the make.fun "Boost X Daily" bounty
// (boost-x-daily-20261211-2000).
//
// The entry itself is the list of X post addresses in POSTS.json: quote
// posts by @mycoin68 answering posts by @makefunai. This program reads
// that list from the bot directory, sanity-checks its shape, and copies
// it into the output directory where the grader picks it up.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

function fail(message: string): never {
  console.error(`boost-x entry: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
} catch {
  fail(`cannot read POSTS.json in ${botDir}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('"posts" must be an array of 1 to 4 post addresses');
}
for (const post of posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    fail(`not an X post address: ${String(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
console.log(`handed in POSTS.json naming ${posts.length} post(s)`);
