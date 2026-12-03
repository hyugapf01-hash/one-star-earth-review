// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of planet Earth, as filed by a
// disappointed alien tourist, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, standard library only. Deterministic: same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: one specific grievance (the local transport timetable),
// delivered deadpan, closing on the one-star verdict.
const REVIEW =
  "The brochure promised free gravity, yet the stairs felt designed by someone who had never used one, and the buses run on a timetable their drivers cannot read. One star: four light-years for a blue sky, and I left with wet socks and a parking fine.";

function sentenceCount(text: string): number {
  // Count sentence-ending punctuation followed by a space or the end.
  const matches = text.match(/[.!?]+(?=\s|$)/g);
  return matches === null ? 0 : matches.length;
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 250) {
    throw new Error(`review must be 1-250 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  if (sentenceCount(text) > 2) {
    throw new Error(`review must be at most two sentences, got ${sentenceCount(text)}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
validate(REVIEW);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
