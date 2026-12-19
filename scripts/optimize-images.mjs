import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = "public/images";
const QUALITY = 80;
const MAX_WIDTH = 1920;

async function getImages(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...await getImages(fullPath));
    } else if (/\.(jpg|jpeg|png)$/i.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

const files = await getImages(ROOT);
let before = 0;
let after = 0;

console.log(`\nOptimizing ${files.length} images...\n`);

for (const file of files) {
  const output = file.replace(/\.(jpg|jpeg|png)$/i, ".webp");

  const inputSize = (await fs.stat(file)).size;

  await sharp(file)
    .resize({
      width: MAX_WIDTH,
      withoutEnlargement: true,
    })
    .webp({
      quality: QUALITY,
      effort: 6,
      alphaQuality: 90,
    })
    .toFile(output);

  const outputSize = (await fs.stat(output)).size;

  before += inputSize;
  after += outputSize;

  console.log(
    `${path.basename(file)}: ` +
    `${(inputSize / 1024).toFixed(1)} KB → ` +
    `${(outputSize / 1024).toFixed(1)} KB`
  );
}

console.log("\n-------------------------------");
console.log(`Original: ${(before / 1024 / 1024).toFixed(2)} MB`);
console.log(`Optimized: ${(after / 1024 / 1024).toFixed(2)} MB`);
console.log(
  `Saved: ${((1 - after / before) * 100).toFixed(1)}%`
);
console.log("-------------------------------\n");
