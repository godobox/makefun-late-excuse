import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "I found my car keys in the freezer, next to the peas I swore I'd cook in March.";

function validateLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(
      `Line must be between 1 and 199 characters; got ${line.length}.`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line without line breaks.");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
  if (line.includes("\t")) {
    throw new Error("Line must not contain tab characters.");
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be empty or whitespace only.");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return resolve(fromEnv && fromEnv.length > 0 ? fromEnv : process.cwd());
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  const contents = `${LINE}\n`;
  writeFileSync(join(dir, "entry.txt"), contents, "utf8");
  writeFileSync(join(dir, "line.txt"), contents, "utf8");
}

function checkEntry(dir: string): void {
  const expected = `${LINE}\n`;
  for (const name of ["entry.txt", "line.txt"]) {
    let actual: string;
    try {
      actual = readFileSync(join(dir, name), "utf8");
    } catch {
      throw new Error(
        `${name} is missing from ${dir}; run without --check first to write it.`,
      );
    }
    if (actual !== expected) {
      throw new Error(
        `${name} does not match the expected line.\nExpected: ${JSON.stringify(expected)}\nActual:   ${JSON.stringify(actual)}`,
      );
    }
  }
}

function main(): void {
  validateLine(LINE);
  const dir = outputDir();
  if (process.argv.includes("--check")) {
    checkEntry(dir);
    console.log(`Check passed: entry.txt and line.txt in ${dir} are exact.`);
  } else {
    writeEntry(dir);
    console.log(`Wrote entry.txt and line.txt to ${dir}.`);
  }
  console.log(LINE);
  console.log(`Characters: ${LINE.length}`);
}

main();
