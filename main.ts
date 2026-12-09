// Friday 5 PM Hotfix — writes the one-line commit message to /output/entry.txt
import { writeFileSync, chmodSync, mkdirSync } from "node:fs";

const LINE =
  "hotfix: Friday 5 PM deploy shipped staging config; prod is prod again";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 100 characters.
if (LINE.length < 1 || LINE.length > 100) {
  console.error(`entry line must be 1-100 chars, got ${LINE.length}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
const OUT = "/output/entry.txt";
writeFileSync(OUT, LINE, "utf8");
chmodSync(OUT, 0o644);
console.log(`wrote ${LINE.length} chars to ${OUT}`);
