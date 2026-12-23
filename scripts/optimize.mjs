import sharp from "sharp";
import { readFile, mkdir } from "node:fs/promises";

const { images, banner } = JSON.parse(await readFile("src/data/content.json", "utf8"));
await mkdir("public/img", { recursive: true });

async function save(url, outputs) {
  const res = await fetch(url);
  if (!res.ok) return console.log("Failed:", url);
  const data = Buffer.from(await res.arrayBuffer());
  for (const [name, width] of outputs) {
    await sharp(data).rotate().resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 }).toFile("public/img/" + name + ".webp");
    console.log("OK", name);
  }
}

await save(banner, [["banner", 1400]]);
for (const [i, url] of images.entries()) {
  await save(url, [["t-" + (i + 1), 500], ["f-" + (i + 1), 1600]]);
}
