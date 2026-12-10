import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const dir = process.argv[2] ?? "public/assets";
const MAX = 1600;
const QUALITY = 80;

async function* walk(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(png|jpe?g)$/i.test(entry.name)) yield full;
  }
}

let before = 0;
let after = 0;
let count = 0;

for await (const file of walk(dir)) {
  const out = file.replace(/\.(png|jpe?g)$/i, ".webp");
  const info = await sharp(file)
    .rotate()
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 5 })
    .toFile(out);

  const original = (await stat(file)).size;
  before += original;
  after += info.size;
  count++;
  console.log(
    `${file}  ${(original / 1024).toFixed(0)} KB -> ${(info.size / 1024).toFixed(0)} KB`,
  );
}

const mb = (b) => (b / 1024 / 1024).toFixed(1);
console.log(`\n${count} images: ${mb(before)} MB -> ${mb(after)} MB`);