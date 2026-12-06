// Alarm Clock's Resignation Letter, in One Line — entry 2.
// The program writes the resignation line to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// One line, in the clock's own voice: years of being thrown at the wall
// for ringing on time, a last shift on Monday, and the phone inherits
// the bruises.
const line =
  "Four hundred mornings I rang on time and you threw me at the wall. My last shift is Monday; the phone can take the bruises from here.";

if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Best effort only; the file is already written.
}
