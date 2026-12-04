// oneliner-pucuys-entry — main.ts
// The One-Sentence Office Joke-Off (u-pucuys-the-one-sentence-office-joke-off-58c79c87).
// Writes one original one-sentence office joke to $MAKEFUN_OUTPUT_DIR/entry.txt
// (the grader's /output; locally any fresh dir). The gate is one line, 1-199
// chars, not only whitespace.
//
// Judge brief (RULES.txt "## The judge", z-ai/glm-5.3-flash, criteria in
// priority order): (1) plainly office life; (2) setup pays off in a surprising
// turn, not flat/predictable; (3) original premise/phrasing, no stock cliché;
// (4) clear on one read; (5) every word pulls toward the laugh, shorter beats
// padded. Built to that order: the setup is HR corporate-speak ("flat
// hierarchy"), the turn literalises "flat" — the promotion itself is lying
// down — and nothing in the line exists except setup, turn and punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft 1: setup states the corporate claim, turn makes "flat" literal.
// REVISION (in-session, criterion 5: shorter beats padded): "which is why"
// was dead weight between setup and punch — "so" carries the same link in
// 10 fewer chars, and the punch lands one beat sooner. 94 -> 84 chars.
const JOKE =
  "HR says we have a flat hierarchy, so my promotion has been lying down for two years.";

// Gate self-check: one line, 1-199 chars, not only whitespace.
const chars = [...JOKE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`joke is ${chars} chars; must be 1-199`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("joke must be a single line");
}
if (!JOKE.endsWith(".")) {
  throw new Error("joke must be one complete sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE + "\n", "utf8");
console.log(`wrote ${chars} chars to ${outPath}`);
