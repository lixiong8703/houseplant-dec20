// One Line From a Houseplant That Has Given Up — make.fun entry.
// Champion of an 18-line tournament scored against the published judge
// brief (see CANDIDATES.md): explicit surrender, plant-only evidence
// (dropped leaves), the owner quoted back, deadpan, 118 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I dropped four leaves in March and you called it 'a phase.' It wasn't a phase. It was my resignation, in installments.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1..160 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");

// Read-back self-check: what the gate reads must be exactly the champion
// line plus one newline, re-validated after the write.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE + "\n") {
  throw new Error("read-back mismatch: /output/entry.txt is not the entry line");
}
validate(written.slice(0, -1));
