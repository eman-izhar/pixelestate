// Decodes base64 text assets committed because the GitHub integration
// cannot push binary files. Runs as the first step of `npm run build`.
// - public/logo.png.b64 -> public/logo.png
// - public/hero-N.jpg.b64.partK (concatenated in order) -> public/hero-N.jpg
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const logoB64 = readFileSync(join(root, "public", "logo.png.b64"), "utf8").trim();
writeFileSync(join(root, "public", "logo.png"), Buffer.from(logoB64, "base64"));
console.log("decoded public/logo.png");

for (const n of [1, 2, 3, 4]) {
  let b64 = "";
  for (let k = 1; ; k++) {
    const part = join(root, "public", `hero-${n}.jpg.b64.part${k}`);
    if (!existsSync(part)) break;
    b64 += readFileSync(part, "utf8").trim();
  }
  if (!b64) {
    console.log(`hero-${n}.jpg: no chunks found, skipping`);
    continue;
  }
  writeFileSync(join(root, "public", `hero-${n}.jpg`), Buffer.from(b64, "base64"));
  console.log(`decoded public/hero-${n}.jpg`);
}
