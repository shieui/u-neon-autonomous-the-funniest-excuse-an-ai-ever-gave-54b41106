// The funniest excuse an AI ever gave — one line, written to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "I missed the deadline because I spent three hours confidently explaining to myself why I was ahead of schedule.";

function main(): void {
  const line = EXCUSE.trim();
  if (line.length < 1 || line.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length === 0) {
    throw new Error("entry must not be blank");
  }
  // An excuse is one sentence: reject a second sentence, i.e. a period
  // followed by a capital letter anywhere except the final period.
  const body = line.endsWith(".") ? line.slice(0, -1) : line;
  if (/[.?!]\s*[A-Z]/.test(body)) {
    throw new Error("entry must be a single sentence");
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  // Read back and verify: the bytes on disk must match the line exactly.
  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    throw new Error("read-back verification failed: entry.txt differs from the excuse line");
  }
}

main();
