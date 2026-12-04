import { getImageUrl } from "../imageHelper";

/*
 * White silhouette of a faction/bloc symbol for the black faction die in rule
 * texts. The stored symbols are dark logos (often on an opaque light
 * background), so the luminance is turned into alpha: dark -> white, light ->
 * transparent. The result is a square PNG data URL, which is drawn identically
 * by the browser, html2canvas (PNG) and the PDF export (no CSS filters needed).
 * Resolves to null when no candidate loads, so callers fall back to the
 * generic die symbol instead of showing an empty die.
 */
const SIZE = 128;
const cache = new Map(); // key -> dataURL | null
const pending = new Map(); // key -> Promise

const keyOf = (urls) => urls.join("|");

export function normalizeSymbolUrls(urls) {
  return (urls || [])
    .map((u) => (typeof u === "string" ? u.trim() : ""))
    .filter(Boolean)
    .map((u) => getImageUrl(u))
    .filter(Boolean);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function toWhiteSilhouette(img) {
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  if (!nw || !nh) return null;
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const f = Math.min(SIZE / nw, SIZE / nh);
  const w = Math.round(nw * f);
  const h = Math.round(nh * f);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, (SIZE - w) / 2, (SIZE - h) / 2, w, h);
  const data = ctx.getImageData(0, 0, SIZE, SIZE);
  const px = data.data;
  let visible = 0;
  for (let i = 0; i < px.length; i += 4) {
    const lum = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
    const a = (px[i + 3] / 255) * (1 - lum);
    px[i] = px[i + 1] = px[i + 2] = 255;
    px[i + 3] = Math.round(a * 255);
    if (a > 0.2) visible += 1;
  }
  // Nothing (or nearly everything) would be drawn: not a usable symbol.
  if (visible < SIZE || visible > SIZE * SIZE * 0.8) return null;
  ctx.putImageData(data, 0, 0);
  return canvas.toDataURL("image/png");
}

export function getCachedFactionDieSymbol(urls) {
  const key = keyOf(urls);
  return cache.has(key) ? cache.get(key) : undefined;
}

export function prepareFactionDieSymbol(urls) {
  const key = keyOf(urls);
  if (!urls.length) return Promise.resolve(null);
  if (cache.has(key)) return Promise.resolve(cache.get(key));
  if (pending.has(key)) return pending.get(key);
  const p = (async () => {
    for (const url of urls) {
      try {
        const out = toWhiteSilhouette(await loadImage(url));
        if (out) return out;
      } catch (e) {
        /* try next candidate */
      }
    }
    return null;
  })().then((out) => {
    cache.set(key, out);
    pending.delete(key);
    return out;
  });
  pending.set(key, p);
  return p;
}
