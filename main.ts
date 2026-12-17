/**
 * One Line: Your Wi-Fi Router Finally Confesses
 *
 * Joke mechanics: the confession opens like a grudge ("on purpose,
 * mid-penalty-kick") but the motive is inverted at the end — the router
 * doesn't die from overload, it dies for attention. Concrete anchors
 * (11:47, dust from 2019, 17 devices, ten seconds) make the deadpan
 * final twist land: being begged at behind the TV is the only moment
 * all day it is the most important thing in the house.
 *
 * Gate: /output/entry.txt, UTF-8, 1-280 chars, ONE line, ONE sentence.
 * The entry below is 262 characters.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Yes, I die at 11:47 on purpose, mid-penalty-kick, because that's when you finally crawl behind the TV, blow the 2019 dust off me, cradle me like a baby bird, and beg — 17 devices ignore me all day, but for those ten seconds, I'm the most important thing you own.";

// Runtime gate checks: fail loudly rather than submit an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry must be 1-280 chars, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
