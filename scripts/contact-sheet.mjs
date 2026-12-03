import sharp from "sharp";
import { readdir } from "node:fs/promises";

const files = (await readdir(".source-assets")).filter((file) => /^jax-.*\.(jpg|png)$/.test(file));
const columns = 5;
const width = 240;
const height = 210;
const rows = Math.ceil(files.length / columns);
const composites = await Promise.all(files.map(async (file, index) => ({
  input: await sharp(`.source-assets/${file}`)
    .resize(width, height - 30, { fit: "cover" })
    .composite([{ input: Buffer.from(`<svg width="${width}" height="30"><rect width="100%" height="100%" fill="#f2eadc"/><text x="12" y="21" font-family="sans-serif" font-size="16" fill="#231f1b">${file}</text></svg>`), top: height - 30, left: 0 }])
    .png()
    .toBuffer(),
  left: (index % columns) * width,
  top: Math.floor(index / columns) * height,
})));
await sharp({ create: { width: columns * width, height: rows * height, channels: 3, background: "#f2eadc" } })
  .composite(composites)
  .png()
  .toFile(".source-assets/contact-sheet.png");
