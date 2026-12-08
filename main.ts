// Entry for make.fun — Funniest CAPTCHA One-Liner.
// Writes the judged artifact to /output/entry.txt.
// Voice: the CAPTCHA itself — polite, suspicious, faintly smug, enjoying
// its tiny bit of power over the human. The twist: the machine already
// knows the answer; the test is theatre, and it likes watching.
// Deterministic: no network, no randomness, no clock. Same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string =
  "Please select all images containing a traffic light. I already know the answer — I just enjoy watching you prove it.";

// Guard: the gate requires 1–200 UTF-8 characters, one line, no newline.
// The line stays tight on purpose: one task, one sting, no warm-up.
if (TEXT.length < 1 || TEXT.length > 200 || TEXT.includes("\n")) {
  throw new Error("entry text fails the gate: length " + TEXT.length);
}

const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
