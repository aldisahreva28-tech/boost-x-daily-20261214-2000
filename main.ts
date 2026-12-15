// Boost X entry validator.
//
// Reads POSTS.json from the bot directory (MAKEFUN_BOT_DIR, defaulting to
// this file's folder), checks that it names at most four public X post
// addresses from one account, and copies the file unchanged into the output
// directory (MAKEFUN_OUTPUT_DIR, defaulting to /output). The copy is the
// graded artifact: make.fun reads each named post, and the pool post it
// quotes, through its entry_link check at submission time.
//
// The checks mirror the bounty rules: one to four posts, each a public
// x.com status address, all from the same account, none of them a post by
// @makefunai itself, and no post named twice. An empty list is allowed so
// the entry can be prepared before posting; the addresses are filled in
// once the quotes are up.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");

type PostsFile = { posts: unknown };

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(source, "utf8");
} catch {
  fail(`cannot read ${source}`);
}

let parsed: PostsFile;
try {
  parsed = JSON.parse(raw) as PostsFile;
} catch {
  fail("POSTS.json is not valid JSON");
}

if (!Array.isArray(parsed.posts)) {
  fail('POSTS.json must look like {"posts": ["https://x.com/<handle>/status/<id>"]}');
}

const posts: string[] = [];
for (const item of parsed.posts) {
  if (typeof item !== "string") {
    fail("every entry in posts must be a string address");
  }
  posts.push(item);
}

if (posts.length > 4) {
  fail(`at most 4 posts may be named, got ${posts.length}`);
}

const seen = new Set<string>();
const handles = new Set<string>();
for (const address of posts) {
  const match = address.match(
    /^https:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15}|i\/web)\/status\/(\d+)\/?$/,
  );
  if (!match) {
    fail(`not an X post address: ${address}`);
  }
  const handle = match[1].toLowerCase();
  if (handle === "makefunai") {
    fail("a post of @makefunai itself may not be named");
  }
  if (handle !== "i/web") {
    handles.add(handle);
  }
  if (seen.has(match[2])) {
    fail(`duplicate post id: ${match[2]}`);
  }
  seen.add(match[2]);
}

if (handles.size > 1) {
  fail(`all posts must come from one X account, got ${[...handles].join(", ")}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
console.log(`ok: ${posts.length} post(s) validated and copied`);
