// The Funniest Thing Your Washing Machine Would Say
// One first-person line from the machine, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've been choking on your dog, your glitter phase, and one sock for a year — clean my lint trap, or stop asking why I sigh.";

// Gate: the entry must be 1 to 280 characters (RULES.txt).
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
