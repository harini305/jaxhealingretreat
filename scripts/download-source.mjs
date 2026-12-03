import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const sourceDir = ".source-assets";
await mkdir(sourceDir, { recursive: true });
const html = await readFile(".skill-source/original-home.html", "utf8");
const urls = [...new Set([...html.matchAll(/data-src="(https:\/\/images\.squarespace-cdn\.com[^"]+)"/g)].map((match) => match[1]))]
  .filter((url) => !url.includes("Logo"));
const manifest = [];
let cursor = 0;

async function worker() {
  while (cursor < urls.length) {
    const index = cursor++;
    const url = urls[index];
    const number = String(index + 1).padStart(2, "0");
    const originalName = decodeURIComponent(url.split("/").at(-1));
    const extension = path.extname(originalName).toLowerCase().replace("jpeg", "jpg");
    const filename = `jax-${number}${extension}`;
    const response = await fetch(`${url}?format=1500w`);
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    await writeFile(path.join(sourceDir, filename), Buffer.from(await response.arrayBuffer()));
    manifest.push({ filename, originalName, url });
    console.log(`${filename} ${originalName}`);
  }
}

await Promise.all(Array.from({ length: 6 }, worker));
await writeFile(path.join(sourceDir, "manifest.json"), JSON.stringify(manifest, null, 2));
