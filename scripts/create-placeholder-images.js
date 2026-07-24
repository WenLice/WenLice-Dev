/**
 * One-time script: creates a minimal placeholder PNG in each developer's resume folder
 * so profile images display until you replace them with real photos.
 * Run: node scripts/create-placeholder-images.js
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const resumeBase = path.join(__dirname, "..", "public", "resume");

// Smallest valid 1x1 transparent PNG (67 bytes)
const PLACEHOLDER_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQYGWNgYGD4DwABBAEAqXIB5QAAAABJRU5ErkJggg==",
  "base64"
);

const developers = [
  { folder: "keval", file: "keval-panchasara.png" },
  { folder: "ajay", file: "ajay-nikam.png" },
  { folder: "krishna", file: "krishna-patel.png" },
  { folder: "roushan", file: "roushan-singh.png" },
  { folder: "sagar", file: "sagar-maheta.png" },
  { folder: "satyam", file: "satyam-singh.png" },
];

for (const dev of developers) {
  const dir = path.join(resumeBase, dev.folder);
  const filePath = path.join(dir, dev.file);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, PLACEHOLDER_PNG);
  console.log("Created:", filePath);
}
console.log("Done. Replace these with real photos when ready.");
