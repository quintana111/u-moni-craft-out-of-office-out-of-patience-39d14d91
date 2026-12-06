// Out-of-Office entry writer.
// Contract: writes the locked 129-byte one-line auto-reply verbatim
// (no trailing newline) to the grader's output path.
// Output resolution: MAKEFUN_OUTPUT_DIR -> argv[2] -> /output/entry.txt.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Thank you for your message. I am currently out of office, recalibrating after your request for a haiku about a stapler's divorce.";

function resolveEntryPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return join(envDir, "entry.txt");
  }
  const arg = process.argv[2];
  if (arg) {
    if (existsSync(arg) && statSync(arg).isDirectory()) {
      return join(arg, "entry.txt");
    }
    return arg;
  }
  return "/output/entry.txt";
}

const outPath = resolveEntryPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
