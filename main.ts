import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-line office joke for "Make the AI Judge Laugh" (u-alfasurya91-make-the-ai-judge-laugh-6ed40225).
// Aimed at the judge itself: it reads ten thousand office jokes, so its "bonus"
// is the classic office non-reward — a pizza party, plus a meeting about it.
// Punch lands in the last words; pure ASCII, short on purpose (tie-break is bytes).
const LINE =
  "Judge, after ten thousand office jokes, your bonus is a pizza party and a meeting about it.";

// Loud gate: the sealed scorer requires UTF-8 text of 1-200 characters,
// not only whitespace, a single line, no trailing newline in the file.
const chars = [...LINE].length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} chars out of range 1-200`);
}
if (bytes !== chars) {
  throw new Error("entry must be pure ASCII so bytes equal chars (tie-break is bytes)");
}
if (bytes > 200) {
  throw new Error(`entry is ${bytes} bytes, over the 200-char gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE || LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace or have leading/trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// Read back and verify byte-for-byte: no trailing newline, exact content.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the entry line");
}
console.log(`wrote /output/entry.txt (${chars} chars, ${bytes} bytes)`);
