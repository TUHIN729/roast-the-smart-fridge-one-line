// Roast the Smart Fridge: One Line, Best Laugh Wins
// Entry program for u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9.
// Writes a single roast line (1-160 characters, UTF-8) to /output/entry.txt.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "My smart fridge plays ads on its touchscreen every morning — I paid four grand for a billboard that keeps the milk cold on the side.";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Prepare /output: clear only its contents, never remove the directory itself.
  mkdirSync("/output", { recursive: true });
  for (const name of readdirSync("/output")) {
    rmSync(`/output/${name}`, { recursive: true, force: true });
  }
  writeFileSync("/output/entry.txt", line, "utf8");
  console.log(`wrote ${line.length} characters to /output/entry.txt`);
}

main();
