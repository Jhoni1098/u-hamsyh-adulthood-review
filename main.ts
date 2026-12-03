// Adulthood, Reviewed in One Sentence — make.fun entry
// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
//
// Writes a single-line product review of being an adult to
// /output/entry.txt (no trailing newline) and prints it to stdout.
// Node 22+, no dependencies, no network.
//
// The line: the check engine light stays on for six months and gets
// rebranded as a financial plan — a specific, wince-inducing adult
// truth in the voice of a one-star store review.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star: adulthood is driving with the check engine light on for six months and calling it a financial plan.";

const outDir = process.env.OUTPUT_DIR || "/output";

// Gate self-check, mirroring the sealed scorer and the bounty rules:
// /output/entry.txt must be UTF-8 text of 1 to 160 characters, a single
// line, not only whitespace — and the review itself must be one
// sentence of at most 25 words. Fail loudly here rather than shipping
// an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
}
const words = LINE.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry is ${words} words, over the 25-word cap`);
}
if (!/^[^.!?]*[.!?]$/.test(LINE)) {
  throw new Error("entry must be exactly one sentence");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
