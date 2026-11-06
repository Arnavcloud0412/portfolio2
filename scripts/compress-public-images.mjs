import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.join(process.cwd(), "public");

/** Screenshots / opaque UI captures — WebP wins hard over PNG. */
const PROJECT_DIR = path.join(ROOT, "project-images");

/** Keep alpha; still shrink + crush. */
const TRANSPARENT_KEEP = new Set([
  "arnav_sticker_transparent.png",
  "mountain-only.png",
  "mountain-peak.png",
  "mountain-base-mist-overlay.png",
  "Mountain Base Mist Overlay.png",
  "Bold Black Calligraphic Loop Mark.png",
  "darkmode_logo.png",
  "favion.png",
]);

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(0)}KB`;
}

async function writeIfSmaller(file, buffer, beforeLen) {
  if (buffer.length >= beforeLen) return false;
  fs.writeFileSync(file, buffer);
  console.log(`  ${path.relative(ROOT, file)}: ${formatKb(beforeLen)} → ${formatKb(buffer.length)}`);
  return true;
}

async function compressProjectImage(file) {
  const ext = path.extname(file).toLowerCase();
  if (![".png", ".jpg", ".jpeg", ".webp"].includes(ext)) return;

  const before = fs.readFileSync(file);
  const base = file.slice(0, -ext.length);
  const webpOut = `${base}.webp`;

  // Card + retina ≈ 900–1200px is plenty; keep a little headroom for detail pages.
  const webp = await sharp(before, { failOn: "none" })
    .rotate()
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 72, effort: 6, alphaQuality: 80 })
    .toBuffer();

  fs.writeFileSync(webpOut, webp);
  console.log(
    `  ${path.relative(ROOT, webpOut)}: ${formatKb(before.length)} → ${formatKb(webp.length)} (webp)`
  );

  // Keep a compact PNG fallback for older paths / crawlers.
  const png = await sharp(before, { failOn: "none" })
    .rotate()
    .resize({ width: 1400, withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: true, quality: 80, effort: 10 })
    .toBuffer();

  if (png.length < before.length) {
    fs.writeFileSync(file.replace(/\.(jpg|jpeg|webp)$/i, ".png"), png);
    // If source was already png, overwrite it.
    if (ext === ".png") fs.writeFileSync(file, png);
    console.log(`  ${path.relative(ROOT, file)}: ${formatKb(before.length)} → ${formatKb(png.length)} (png)`);
  }
}

async function compressTransparentPng(file) {
  const before = fs.readFileSync(file);
  const meta = await sharp(before, { failOn: "none" }).metadata();
  let pipeline = sharp(before, { failOn: "none" }).rotate();

  const maxW = file.includes("sticker") ? 900 : 1600;
  if ((meta.width ?? 0) > maxW) {
    pipeline = pipeline.resize({ width: maxW, withoutEnlargement: true });
  }

  const after = await pipeline
    .png({ compressionLevel: 9, effort: 10, adaptiveFiltering: true })
    .toBuffer();

  await writeIfSmaller(file, after, before.length);
}

async function compressGeneric(file) {
  const ext = path.extname(file).toLowerCase();
  const name = path.basename(file);
  const before = fs.readFileSync(file);

  if (TRANSPARENT_KEEP.has(name) || (ext === ".png" && name.toLowerCase().includes("transparent"))) {
    await compressTransparentPng(file);
    return;
  }

  if (ext === ".png") {
    const meta = await sharp(before, { failOn: "none" }).metadata();
    // Opaque photo-like PNGs → WebP sibling + crushed PNG
    if (!meta.hasAlpha) {
      const webpOut = file.replace(/\.png$/i, ".webp");
      const webp = await sharp(before, { failOn: "none" })
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 74, effort: 6 })
        .toBuffer();
      fs.writeFileSync(webpOut, webp);
      console.log(`  ${path.relative(ROOT, webpOut)}: ${formatKb(before.length)} → ${formatKb(webp.length)} (webp)`);
    }

    const png = await sharp(before, { failOn: "none" })
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .png({ compressionLevel: 9, effort: 10, palette: !(await sharp(before).metadata()).hasAlpha })
      .toBuffer();
    await writeIfSmaller(file, png, before.length);
    return;
  }

  if (ext === ".jpg" || ext === ".jpeg") {
    const after = await sharp(before, { failOn: "none" })
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .jpeg({ quality: 76, mozjpeg: true })
      .toBuffer();
    await writeIfSmaller(file, after, before.length);
    return;
  }

  if (ext === ".webp") {
    const after = await sharp(before, { failOn: "none" })
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 74, effort: 6 })
      .toBuffer();
    await writeIfSmaller(file, after, before.length);
  }
}

async function walkProjects() {
  if (!fs.existsSync(PROJECT_DIR)) return;
  console.log("\nProject images → WebP + compact PNG");
  for (const entry of fs.readdirSync(PROJECT_DIR)) {
    const full = path.join(PROJECT_DIR, entry);
    if (!fs.statSync(full).isFile()) continue;
    // Prefer numbered assets; still compress named duplicates.
    await compressProjectImage(full);
  }
}

async function walkRest(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (path.basename(full) === "project-images") continue;
      await walkRest(full);
      continue;
    }
    const ext = path.extname(entry.name).toLowerCase();
    if (![".png", ".jpg", ".jpeg", ".webp"].includes(ext)) continue;
    await compressGeneric(full);
  }
}

console.log("Compressing public assets…");
await walkProjects();
console.log("\nOther public images");
await walkRest(ROOT);
console.log("\nDone.");
