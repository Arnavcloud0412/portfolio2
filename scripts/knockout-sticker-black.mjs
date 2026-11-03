import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const file = path.join(process.cwd(), "public", "arnav_sticker_transparent.png");

/** Turn export matte (opaque black) into real transparency. */
async function knockoutBlack(inputPath, threshold = 14) {
  const input = fs.readFileSync(inputPath);
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r <= threshold && g <= threshold && b <= threshold) {
      data[i + 3] = 0;
    }
  }

  const out = await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .png({ compressionLevel: 9 })
    .toBuffer();

  fs.writeFileSync(inputPath, out);
  console.log(`Updated ${inputPath} (${info.width}x${info.height})`);
}

await knockoutBlack(file);
