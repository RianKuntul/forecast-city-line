// The Funniest Forecast for a City That Isn't.
// A weather bulletin for Quibbleford, where the forecast tracks feelings
// as closely as temperatures.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a forecast for the invented city of Quibbleford.
const ENTRY =
  "Tomorrow in Quibbleford: scattered showers of unsent texts, highs of 19°, lows of emotional availability.";

// The gate: 1 to 120 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
