import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.join(process.cwd(), "public");

async function compressFile(file) {
  const ext = path.extname(file).toLowerCase();
  if (![".png", ".jpg", ".jpeg", ".webp"].includes(ext)) return;

  const before = fs.readFileSync(file);
  let pipeline = sharp(before, { failOn: "none" }).rotate();

  if (ext === ".png") {
    const meta = await sharp(before).metadata();
    if ((meta.width ?? 0) > 1920) {
      pipeline = pipeline.resize({ width: 1920, withoutEnlargement: true });
    }
    pipeline = pipeline.png({ compressionLevel: 9, effort: 10 });
  } else if (ext === ".jpg" || ext === ".jpeg") {
    pipeline = pipeline.jpeg({ quality: 78, mozjpeg: true });
  } else {
    pipeline = pipeline.webp({ quality: 78 });
  }

  const after = await pipeline.toBuffer();
  if (after.length < before.length) {
    fs.writeFileSync(file, after);
    console.log(
      `${path.relative(ROOT, file)}: ${(before.length / 1024).toFixed(0)}KB → ${(after.length / 1024).toFixed(0)}KB`
    );
  }
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else void compressFile(full);
  }
}

walk(ROOT);
