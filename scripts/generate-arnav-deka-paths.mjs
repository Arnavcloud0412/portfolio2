import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";

const fontPath = path.join(
  process.cwd(),
  "public",
  "AnandaBlackPersonalUseRegular-rg9Rx.ttf"
);
const outPath = path.join(process.cwd(), "src", "data", "arnav-deka-paths.json");

const buf = fs.readFileSync(fontPath);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));

const text = "Arnav Deka";
const fontSize = 72;
const rough = font.getPath(text, 0, 0, fontSize);
const bb = rough.getBoundingBox();
const shaped = font.getPath(text, -bb.x1 + 2, -bb.y1 + 2, fontSize);
const box = shaped.getBoundingBox();

const subpaths = [];
let cur = [];
for (const c of shaped.commands) {
  if (c.type === "M" && cur.length) {
    subpaths.push(cur);
    cur = [c];
  } else {
    cur.push(c);
  }
}
if (cur.length) subpaths.push(cur);

function cmdsToD(cmds) {
  return cmds
    .map((c) => {
      if (c.type === "M") return `M${c.x} ${c.y}`;
      if (c.type === "L") return `L${c.x} ${c.y}`;
      if (c.type === "C") return `C${c.x1} ${c.y1} ${c.x2} ${c.y2} ${c.x} ${c.y}`;
      if (c.type === "Q") return `Q${c.x1} ${c.y1} ${c.x} ${c.y}`;
      if (c.type === "Z") return "Z";
      return "";
    })
    .join(" ");
}

const pad = 4;
/** Lottie post-logo text: frames 226.2 → 385.8 @ 60fps */
const startSec = 226.2 / 60;
const endSec = 385.8 / 60;

const payload = {
  text,
  viewBox: [0, 0, box.x2 + pad, box.y2 + pad],
  paths: subpaths.map(cmdsToD),
  timing: {
    startSec,
    endSec,
    durationSec: endSec - startSec,
  },
};

fs.writeFileSync(outPath, JSON.stringify(payload));
console.log(`Wrote ${payload.paths.length} paths → ${outPath}`);
