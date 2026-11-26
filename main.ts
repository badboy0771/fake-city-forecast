// fake-city-forecast — one-line weather forecast for a city that does not exist.
//
// Pipeline: read line.txt -> validate -> write /output/entry.txt -> verify
// the round-trip. The gate accepts UTF-8 text of 1-120 characters, so the
// checks below mirror it exactly: one line, no trailing newline in the
// output file, not blank, and within the character limit (counted in code
// points, the way a reader counts characters).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const MIN_LEN = 1;
const MAX_LEN = 120;

function loadLine(path) {
  const raw = readFileSync(path, "utf8");
  // Exactly one line: allow a single trailing newline in the source file,
  // reject anything else (embedded newlines, CRs, blank content).
  const line = raw.replace(/\r?\n$/, "");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line.txt must contain exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("line.txt must not be blank");
  }
  return line;
}

function validate(line) {
  const chars = [...line].length; // code points, not UTF-16 units
  const bytes = Buffer.byteLength(line, "utf8");
  if (chars < MIN_LEN || chars > MAX_LEN) {
    throw new Error(`line must be ${MIN_LEN}-${MAX_LEN} characters, got ${chars}`);
  }
  return { chars, bytes };
}

function main() {
  const line = loadLine(new URL("./line.txt", import.meta.url));
  const { chars, bytes } = validate(line);

  const outDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8"); // no trailing newline: the file IS the line

  // Round-trip verification: what we wrote must read back identical.
  const back = readFileSync(outPath, "utf8");
  if (back !== line) {
    throw new Error("round-trip verification failed: entry.txt differs from line.txt");
  }
  console.log(`OK: ${chars} chars / ${bytes} bytes -> ${outPath}`);
  console.log(line);
}

main();
