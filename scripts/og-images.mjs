import sharp from "sharp";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";

const projects = JSON.parse(await readFile("src/data/projects.json", "utf8"));
const OUT = "public/og";
await mkdir(OUT, { recursive: true });

const toOg = (src, name) =>
  sharp(path.join("public", src))
    .resize(1200, 630, { fit: "cover", position: "attention" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT, `${name}.jpg`));

const room = await sharp("public/assets/renderDay02.webp").resize({ height: 630 }).toBuffer({ resolveWithObject: true });
const side = Math.floor((1200 - room.info.width) / 2);
await sharp(room.data)
  .extend({ left: side, right: 1200 - room.info.width - side, extendWith: "copy" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(OUT, "home.jpg"));
for (const project of projects) await toOg(project.mainImage, project.slug);

console.log(`OG images: ${projects.length + 1} written to ${OUT}/`);