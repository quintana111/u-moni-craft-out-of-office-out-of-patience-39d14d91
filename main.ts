import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const ENTRY =
  "Thank you for your message. I am currently out of office, recalibrating after your request for a haiku about a stapler's divorce.";

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return resolve(join(envDir, "entry.txt"));
  }
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    try {
      if (statSync(p).isDirectory()) {
        return join(p, "entry.txt");
      }
    } catch {
      // Path does not exist yet: treat it as the file path itself.
    }
    return p;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
