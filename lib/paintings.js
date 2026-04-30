import fs from 'node:fs/promises';
import path from 'node:path';
import { imageSize } from 'image-size';

const PAINTINGS_DIR = path.join(process.cwd(), 'public', 'paintings');
const IMAGE_RE = /^image\.(png|jpe?g|svg|webp|avif|gif)$/i;
const ID_RE = /^([A-Z])(\d{1,2})\.(\d{2})(\d{2})\.(\d{2})$/;

export async function getAllPaintings() {
  let entries;
  try {
    entries = await fs.readdir(PAINTINGS_DIR, { withFileTypes: true });
  } catch {
    return [];
  }

  const paintings = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const id = entry.name;
    const dir = path.join(PAINTINGS_DIR, id);
    const files = await fs.readdir(dir);
    const imageFile = files.find((f) => IMAGE_RE.test(f));
    if (!imageFile) continue;

    let meta = {};
    if (files.includes('meta.data')) {
      try {
        const raw = await fs.readFile(path.join(dir, 'meta.data'), 'utf-8');
        meta = JSON.parse(raw);
      } catch (err) {
        console.warn(`[paintings] invalid meta.data in ${id}: ${err.message}`);
      }
    }

    let width, height;
    try {
      const buf = await fs.readFile(path.join(dir, imageFile));
      const dims = imageSize(buf);
      width = dims.width;
      height = dims.height;
    } catch (err) {
      console.warn(`[paintings] could not read dimensions for ${id}: ${err.message}`);
    }

    paintings.push({
      id,
      image: `/paintings/${id}/${imageFile}`,
      width,
      height,
      ...meta,
    });
  }

  paintings.sort((a, b) => sortKey(b) - sortKey(a));
  return paintings;
}

export async function getPainting(id) {
  const all = await getAllPaintings();
  return all.find((p) => p.id === id) ?? null;
}

export async function getFeatured() {
  const all = await getAllPaintings();
  return all.find((p) => p.featured) ?? all[0] ?? null;
}

// Sort key derived from ID (e.g. M1.0212.26 → year 2026, month M, day 1, 02:12).
// Year dominates; within a year, month letter is compared by char code (approximate).
// Add `"date": "2026-05-01T02:12:00"` in meta.data to override.
function sortKey(p) {
  if (p.date) {
    const t = new Date(p.date).getTime();
    if (!Number.isNaN(t)) return t;
  }
  const m = ID_RE.exec(p.id);
  if (!m) return 0;
  const [, ml, day, hh, mm, yr] = m;
  return (
    parseInt(yr, 10) * 1e10 +
    ml.charCodeAt(0) * 1e8 +
    parseInt(day, 10) * 1e6 +
    parseInt(hh, 10) * 1e4 +
    parseInt(mm, 10) * 100
  );
}
