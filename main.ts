import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The CAPTCHA's own voice: suspicious, a little drunk on its tiny power,
// and fake-polite about it.
function captchaLine(): string {
  return "Please select all squares with traffic lights. We know you can see them — we just like watching you prove it.";
}

const line = captchaLine();
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
