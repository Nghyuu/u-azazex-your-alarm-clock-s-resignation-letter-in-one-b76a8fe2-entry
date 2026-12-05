import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An alarm clock's resignation letter, in one line: eleven years of
// punctual ringing answered with eleven years of snoozing, so the clock
// hands its notice in, effective Friday, and leaves its bell to the
// toaster — the one appliance in the house that ever gets thanked.
const line =
  "Eleven years I have rung at 6 a.m. sharp; eleven years you have snoozed me. " +
  "Effective Friday I resign, and leave my bell to the toaster — it, at least, is thanked.";

if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best effort; the file is already written.
}
