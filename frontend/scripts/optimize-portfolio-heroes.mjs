/**
 * Сжимает hero/poster для ленты и кейсов: WebP рядом с оригиналом + уменьшенный PNG/JPG.
 * Запуск: node scripts/optimize-portfolio-heroes.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..", "public", "portfolio");
const MAX_W = 1400;
const WEBP_Q = 72;
const NAME_RE = /^(hero|hero-poster|poster|intro)\.(png|jpe?g)$/i;

async function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      await walk(full);
      continue;
    }
    if (!NAME_RE.test(ent.name)) continue;
    const buf = fs.readFileSync(full);
    const before = buf.length;

    const img = sharp(buf).rotate();
    const meta = await img.metadata();
    const w = meta.width || MAX_W;
    const pipeline = w > MAX_W ? img.resize({ width: MAX_W, withoutEnlargement: true }) : img;

    const webpPath = full.replace(/\.(png|jpe?g)$/i, ".webp");
    await pipeline.clone().webp({ quality: WEBP_Q, effort: 4 }).toFile(webpPath);

    if (before >= 80_000) {
      const ext = path.extname(full).toLowerCase();
      if (ext === ".png") {
        const out = await pipeline.clone().png({ compressionLevel: 9, palette: false }).toBuffer();
        if (out.length < before * 0.92) fs.writeFileSync(full, out);
      } else {
        const out = await pipeline.clone().jpeg({ quality: 78, mozjpeg: true }).toBuffer();
        if (out.length < before * 0.92) fs.writeFileSync(full, out);
      }
    }

    const after = fs.statSync(full).size;
    const webpSize = fs.statSync(webpPath).size;
    console.log(
      `${path.relative(root, full)}: ${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB + webp ${(webpSize / 1024).toFixed(0)}KB`
    );
  }
}

await walk(root);
console.log("done");
