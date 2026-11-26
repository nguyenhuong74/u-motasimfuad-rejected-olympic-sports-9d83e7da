import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Synchronised sofa assembly: two athletes, one flat-pack, no instructions, and judges award points for staying married afterwards.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if ([...text].length > 200) {
    throw new Error("entry must be at most 200 characters");
  }
  if (text.split("\n").length !== 1) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length} characters to /output/entry.txt`);
}

main();
