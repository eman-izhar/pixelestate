// Decodes public/logo.png.b64 (base64 text, committed because the GitHub
// integration cannot push binary files) into the real public/logo.png
// before Next.js builds. Runs as the first step of `npm run build`.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const b64 = readFileSync(join(root, "public", "logo.png.b64"), "utf8").trim();
writeFileSync(join(root, "public", "logo.png"), Buffer.from(b64, "base64"));
console.log("decoded public/logo.png");
