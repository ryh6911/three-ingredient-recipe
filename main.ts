import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 3-Ingredient Home Recipe That Tastes Expensive.
// Bounty brief: one line, at most 160 characters, naming exactly three
// ingredients with a technique that makes the result taste expensive.
//
// This program emits exactly that single line (plus a trailing newline) to
// entry.txt inside the output directory.

// The entry text: chickpeas, olive oil, smoked paprika — bar-snack energy.
const ENTRY =
  "Crisp canned chickpeas in olive oil until they shatter, dust with smoked paprika, and serve like $14 bar snacks you definitely paid for.";

// Write the entry to <entryDir>/entry.txt, creating the directory if needed.
const entryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(entryDir, { recursive: true });
writeFileSync(join(entryDir, "entry.txt"), ENTRY + "\n", "utf8");
