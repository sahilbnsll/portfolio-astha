/**
 * Turns brand logo images into transparent PNGs.
 *
 *   node scripts/make-transparent-logos.mjs public/logos/brands/bnypay.jpg [more files…]
 *
 * For each file: the background colour is read from the four corners, every pixel of that
 * colour connected to the image edge is made transparent (so white text *inside* a logo
 * stays), edges are softened, the empty margin is trimmed, and the result is written next to
 * the source as <name>.png.
 */
import sharp from "sharp";
import path from "node:path";

const NEAR = 22; // colour distance treated as pure background
const FAR = 70; // distance at which a pixel is fully kept (soft edge in between)

async function makeTransparent(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const px = (x, y) => (y * w + x) * 4;

  // Any see-through pixel means the file already has transparency: only trim it. (Keying such a
  // file can mistake an anti-aliased logo edge in a corner for the background and erase the logo.)
  const corners = [px(0, 0), px(w - 1, 0), px(0, h - 1), px(w - 1, h - 1)];
  let transparent = false;
  for (let i = 3; i < data.length; i += 4) if (data[i] < 250) { transparent = true; break; }

  if (!transparent) {
    const bg = [0, 1, 2].map((c) => corners.reduce((s, i) => s + data[i + c], 0) / corners.length);
    const dist = (i) => Math.max(Math.abs(data[i] - bg[0]), Math.abs(data[i + 1] - bg[1]), Math.abs(data[i + 2] - bg[2]));

    // Flood fill from the border through background-coloured pixels.
    const seen = new Uint8Array(w * h);
    const stack = [];
    for (let x = 0; x < w; x++) stack.push(x, 0, x, h - 1);
    for (let y = 0; y < h; y++) stack.push(0, y, w - 1, y);
    while (stack.length) {
      const y = stack.pop();
      const x = stack.pop();
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const k = y * w + x;
      if (seen[k]) continue;
      const d = dist(k * 4);
      if (d >= FAR) continue;
      seen[k] = 1;
      const i = k * 4;
      const a = d <= NEAR ? 0 : (d - NEAR) / (FAR - NEAR);
      // Un-mix the background from semi-transparent edge pixels so no white halo is left.
      if (a > 0) for (let c = 0; c < 3; c++) data[i + c] = Math.max(0, Math.min(255, Math.round((data[i + c] - bg[c] * (1 - a)) / a)));
      data[i + 3] = Math.round(data[i + 3] * a);
      if (d < FAR) stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
    }
  }

  const out = path.join(path.dirname(file), `${path.parse(file).name}.png`);
  const buf = await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toBuffer();
  await sharp(buf)
    .trim({ threshold: 1 })
    .extend({ top: 2, bottom: 2, left: 2, right: 2, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(out + ".tmp");
  const fs = await import("node:fs/promises");
  await fs.rename(out + ".tmp", out);
  const meta = await sharp(out).metadata();
  console.log(`${path.basename(out)}  ${meta.width}x${meta.height}${transparent ? "  (already transparent, trimmed)" : ""}`);
}

for (const f of process.argv.slice(2)) await makeTransparent(f);
