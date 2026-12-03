import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const selected = [1, 2, 4, 6, 8, 11, 12, 14, 15, 16, 20, 22, 23, 25, 26, 28, 29, 31, 32, 37, 38, 39, 42, 43, 44, 45, 46, 47, 48, 49];
await mkdir("public/images", { recursive: true });
await Promise.all(selected.map(async (number) => {
  const id = String(number).padStart(2, "0");
  const extension = number === 1 || number === 8 ? "png" : "jpg";
  await sharp(`.source-assets/jax-${id}.${extension}`)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(`public/images/jax-${id}.webp`);
}));
