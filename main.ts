// Entry program for make.fun bounty boost-x-daily-20261205-0800 (Node 22, standard library only).
//
// The entry is the four X posts themselves: each one a quote by @mulan2009 of a different
// @makefunai pool post at or above the floor 2128616750208221626, in its own words, carrying
// make.fun and @makefunai plus one play code. The four targets, liked from @mulan2009 first:
//   1. https://x.com/mulan2009/status/2129130288940982456 quotes 2128995813766369486
//      (Jonny Miller, Stateshift anxiety app, about $15K/mo), code makefun-bongo-igloo-barn
//   2. https://x.com/mulan2009/status/2129130514292588721 quotes 2128945816161447974
//      (Misha, Stackr peptide and GLP-1 dose tracker, about $50K in 28 days),
//      code makefun-porridge-spinach-camel
//   3. https://x.com/mulan2009/status/2129130684149112930 quotes 2128905139239165969
//      (Oren Haliva, Recipe One weekly recipe planner, over $25,000 verified revenue),
//      code makefun-sapling-peach-crane
//   4. https://x.com/mulan2009/status/2129130898788610404 quotes 2128745973161902250
//      (Nick Baumeyer, 20-0 all-time NFL roster draft game, past $7,500 verified sales),
//      code makefun-salad-storm-porch
// All four quotes were posted 5 Dec 2026 after the 08:00 UTC opening from the @mulan2009
// account, and each answered @makefunai post was liked from that account before submitting.
//
// What this program does: it reads POSTS.json from the repository root, checks its shape
// (an object with a "posts" array of 1 to 4 https://x.com/mulan2009/status/<digits> URLs),
// then copies POSTS.json byte for byte to the output directory. Nothing else is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_URL = /^https:\/\/x\.com\/mulan2009\/status\/\d+$/;

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'));
let data: unknown;
try {
  data = JSON.parse(raw.toString('utf8'));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof data !== 'object' || data === null || Array.isArray(data)) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json "posts" must list 1 to 4 post URLs');
  process.exit(1);
}
for (const url of posts) {
  if (typeof url !== 'string' || !POST_URL.test(url)) {
    console.error(`POSTS.json holds a bad post URL: ${String(url)}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json lists the same post twice');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
// Read the copy back and confirm it matches byte for byte, so a partial
// write is caught here instead of in the grader.
const written = readFileSync(join(OUTPUT_DIR, 'POSTS.json'));
if (!written.equals(raw)) {
  console.error('POSTS.json copy does not match the source byte for byte');
  process.exit(1);
}
console.log(`copied POSTS.json with ${posts.length} posts to ${OUTPUT_DIR}`);
