import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const dir = "public/optimized";
await mkdir(dir, { recursive: true });
for (const photo of ["solar", "city", "team", "forest", "people"]) {
  const source = sharp("public/assets/" + photo + ".webp");
  for (const width of [480, 764]) {
    await source.clone().resize(width, Math.round(width * 508 / 764), {
      position: "east",
    }).webp({ quality: 80 }).toFile(dir + "/" + photo + "-" + width + ".webp");
  }
}

const hero = sharp("public/assets/solar.webp");
await hero.clone().resize(1200).webp({ quality: 82 }).toFile(dir + "/solar-1200.webp");
await hero.clone().resize(2022).webp({ quality: 85 }).toFile(dir + "/solar-2022.webp");
await hero.clone().resize(1200, 630, { position: "east" }).jpeg({ quality: 85 })
  .toFile(dir + "/share.jpg");
