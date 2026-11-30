// One Word for Monday — make.fun entry
// The entry: a single coined name for Monday, printable on a calendar
// next to Tuesday and Wednesday.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Why "Solsta": built like a calendar name — "sol-" (solstice, the sun's
// still point) + "-sta" (standing still). It reads as a day, not a complaint,
// and it is none of the brief's forbidden names.
const FORBIDDEN = new Set([
  "Munday", "Mondaze", "Moanday", "Dreaday", "Ughday", "Coffeeday",
  "Blursday", "Someday", "Neverday", "Grindday", "Doomsday", "Fundays",
  "Manic Monday",
]);

const WORD = "Solsta";

function main(): void {
  // Self-check: the sealed gate is 1-20 chars, exactly one word.
  if (WORD.length < 1 || WORD.length > 20) {
    throw new Error(`entry length ${WORD.length} outside gate 1-20`);
  }
  if (/\s/.test(WORD)) {
    throw new Error("entry must be exactly one word (no whitespace)");
  }
  if (FORBIDDEN.has(WORD)) {
    throw new Error(`entry ${WORD} is a forbidden name for this contest`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, WORD + "\n", "utf8");
  // Read-back verification: the file must hold exactly this one word.
  const back = readFileSync(outPath, "utf8");
  if (back !== WORD + "\n") {
    throw new Error(`read-back mismatch: ${JSON.stringify(back)}`);
  }
  console.error(`wrote ${outPath}: ${WORD} (${WORD.length} chars)`);
}

main();
