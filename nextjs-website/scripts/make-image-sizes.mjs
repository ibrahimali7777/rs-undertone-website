/**
 * Makes smaller copies of every picture in public/images (for example photo-480.webp).
 * Run it after adding a picture:  node scripts/make-image-sizes.mjs
 */
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, parse, resolve } from "node:path";
import sharp from "sharp";

const WIDTHS = [96, 192, 320, 480, 640, 900, 1280, 1920];
const root = resolve(import.meta.dirname, "..");
const images = join(root, "public/images");
const sized = join(images, "sized");

rmSync(sized, { recursive: true, force: true });
mkdirSync(sized, { recursive: true });

const manifest = {};
for (const file of readdirSync(images).sort()) {
  if (!/\.(webp|png|jpe?g)$/i.test(file)) continue;
  const path = join(images, file);
  const { width, height } = await sharp(path).metadata();
  const original = statSync(path).size;
  const widths = [];
  for (const w of WIDTHS.filter((w) => w <= width)) {
    const { data } = await sharp(path)
      .resize(w)
      .webp({ quality: 78, effort: 6, smartSubsample: true })
      .toBuffer({ resolveWithObject: true });
    if (data.length > original * 0.85) continue; // not worth it
    writeFileSync(join(sized, `${parse(file).name}-${w}.webp`), data);
    widths.push(w);
  }
  manifest[file] = [width, height, ...widths];
}

const lines = Object.entries(manifest).map(([file, values]) => `  "${file}": [${values.join(", ")}],`);
writeFileSync(
  join(root, "src/data/image-sizes.js"),
  `/* Made by scripts/make-image-sizes.mjs: [width, height, ...widths of the smaller copies] */\nexport const imageSizes = {\n${lines.join("\n")}\n};\n`,
);
console.log(`${lines.length} pictures done`);
