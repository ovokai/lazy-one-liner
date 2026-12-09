// The Funniest Lazy One-Liner — entry program.
//
// Step 1: What this program does.
//   It writes exactly one joke — a single line about being lazy — to
//   entry.txt inside the output directory the grader hands it. The joke
//   is a fixed string baked into this file: no randomness, no clock reads,
//   no network, so every run produces byte-identical output.
//
// Step 2: The joke itself, and why it should land.
//   "I set my alarm for 6 a.m. so I could hit snooze with a sense of
//   accomplishment." The twist is that the snooze button — the laziest
//   gesture of the morning — becomes the achievement. The narrator did
//   get up early, in a sense: they set the alarm. The punchline reframes
//   doing nothing as doing something, which is the laziest possible
//   victory lap, and it stays in a likably lazy voice instead of a
//   try-hard quip.
//
// Step 3: Staying inside the gate.
//   The sealed scorer requires entry.txt to be UTF-8 text of 1 to 200
//   characters, not only white space. The line below is 79 characters,
//   comfortably inside the cap, one line, no trailing blank lines.
//   The guard after the joke's definition enforces the cap in code, so
//   a future edit to the joke can never silently break the gate: if the
//   line ever grew past 200 characters or gained a second line, the
//   program would fail loudly there instead of shipping an invalid entry.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I set my alarm for 6 a.m. so I could hit snooze with a sense of accomplishment.";

if (JOKE.length > 200 || JOKE.includes("\n") || JOKE.trim().length === 0) {
  throw new Error("Joke violates the 200-character single-line gate.");
}

// Step 4: Resolve the output directory safely.
//   The grader sets MAKEFUN_OUTPUT_DIR; locally we fall back to an
//   "output" folder next to this file. We only ever create the
//   directory — we never delete, move, or chmod the directory itself,
//   because in the grading sandbox it is a mounted directory owned by
//   the harness, and touching it fails the run.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(OUT_DIR, { recursive: true });

// Step 5: Write the joke and make the file readable.
//   One write, then chmod 0644 on the file only (never on the
//   directory), so the grader can read it whatever user it runs as.
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, JOKE + "\n", "utf8");
chmodSync(outPath, 0o644);
