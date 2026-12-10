// Sauvage at Home: One DIY Recipe — entrypoint.
//
// Writes the recipe from ./recipe.ts to /output/entry.txt (or to the
// directory named by OUTPUT_DIR when set — that is how a local test run
// points it at a scratch folder instead of the grader-mounted /output).
//
// Stdlib only, no network, no input files: the recipe is baked into the
// repository, so every run is deterministic and writes the same text.
//
// One hard rule learned from past rounds: never delete /output. The grader
// mounts that directory, and removing it fails with EBUSY and kills the
// run with exit 1. We only create it (recursively, so an existing mount is
// left untouched) and overwrite entry.txt inside it.
//
// The gate the scorer applies: /output/entry.txt must be UTF-8 text of 1
// to 1000 characters, not only white space. This program checks that same
// range itself before writing, and refuses to write anything outside it,
// so a bad recipe fails loudly here instead of silently at grading time.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { RECIPE } from "./recipe.ts";

// The gate's bounds, copied from the competition rules.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

// Where the grader expects the entry. OUTPUT_DIR exists only for local
// testing; in grading the default /output is used untouched.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

// Count characters the way the gate does: Unicode code points, so a
// multi-byte character (like an em dash) counts once, not per byte.
function charCount(text: string): number {
  return [...text].length;
}

function main(): void {
  const text = RECIPE;
  const chars = charCount(text);

  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `recipe is ${chars} characters, outside the gate range ` +
        `${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("recipe is only white space, which the gate rejects");
  }

  // Create the directory if needed; never remove it (see header note).
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(ENTRY_PATH, text, "utf8");

  console.log(`wrote ${ENTRY_PATH} (${chars} characters)`);
}

main();
