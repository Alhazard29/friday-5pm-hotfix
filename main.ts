// Friday 5 PM Hotfix — one-line commit message for a Friday 5 PM production hotfix.
//
// The line: what broke (the Friday 5 PM deploy shipped the staging config)
// and that it is fixed (prod is prod again), in as few hard words as possible.
// Written by this session for make.fun's
// "Friday 5 PM Hotfix: the sharpest one-line commit message" bounty.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

const LINE =
  "hotfix: Friday 5 PM deploy shipped staging config; prod is prod again";

// Gate (see kit RULES.txt): /output/entry.txt must hold UTF-8 text of
// 1 to 100 characters, not only whitespace. Refuse to write anything
// outside the gate instead of shipping an invalid entry.
const trimmed = LINE.trim();
if (trimmed.length < 1 || LINE.length > 100) {
  console.error(`entry line must be 1-100 chars, got ${LINE.length}`);
  process.exit(1);
}

// Only mkdir/write/copy into /output — never chmod or chown the
// directory itself (the grader runs as uid 65534 with a writable
// /output it does not own). The file inside it is made world-readable.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
