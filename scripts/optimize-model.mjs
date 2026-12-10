import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import {
  dedup,
  instance,
  meshopt,
  prune,
  resample,
  textureCompress,
  weld,
} from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder } from "meshoptimizer";
import sharp from "sharp";
import { statSync } from "node:fs";

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("Usage: npm run optimize:model -- <input.glb> <output.glb>");
  process.exit(1);
}

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    "meshopt.decoder": MeshoptDecoder,
    "meshopt.encoder": MeshoptEncoder,
  });

const doc = await io.read(input);
const root = doc.getRoot();

for (const texture of root.listTextures()) {
  const users = root
    .listMaterials()
    .filter((m) =>
      [
        m.getBaseColorTexture(),
        m.getEmissiveTexture(),
        m.getNormalTexture(),
        m.getMetallicRoughnessTexture(),
        m.getOcclusionTexture(),
      ].includes(texture),
    );
  const onlyOpaqueBaseColor =
    users.length > 0 &&
    users.every(
      (m) => m.getAlphaMode() === "OPAQUE" && m.getBaseColorTexture() === texture,
    );
  if (!onlyOpaqueBaseColor) continue;

  const image = texture.getImage();
  const { hasAlpha } = await sharp(image).metadata();
  if (!hasAlpha) continue;

  texture.setImage(await sharp(image).removeAlpha().png().toBuffer());
  texture.setMimeType("image/png");
  console.log(`  alpha removed: ${texture.getName() || texture.getURI()}`);
}

await doc.transform(
  dedup(),
  instance(),
  weld(),
  resample(),
  prune(),
  textureCompress({ encoder: sharp, targetFormat: "webp", resize: [2048, 2048] }),
  meshopt({ encoder: MeshoptEncoder, level: "medium" }),
);

await io.write(output, doc);

const mb = (file) => (statSync(file).size / 1024 / 1024).toFixed(1);
console.log(`${input} (${mb(input)} MB) -> ${output} (${mb(output)} MB)`);