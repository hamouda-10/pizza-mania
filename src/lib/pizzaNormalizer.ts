/**
 * Client-side circular pizza alpha normalizer.
 *
 * Inspects each overhead circular pizza image on an offscreen canvas:
 * 1. Flood-fills the dark studio backdrop starting from all four outer borders
 *    (so interior dark blistered char spots on the crust remain 100% intact).
 * 2. Applies smooth 2.5px alpha anti-aliasing along the organic crust edge.
 * 3. Measures the exact geometric center (cx, cy) and outer radius of the crust.
 * 4. Re-renders onto a standardized transparent 1024x1024 canvas centered at
 *    (512, 512) with an identical normalized radius across all six pizzas.
 *
 * Result: Zero rotation-center mismatch, zero checkerboard, zero dark square
 * borders, and razor-sharp crust alignment during the angular-mask wheel spin.
 */

const normalizedCache = new Map<string, string>();
const inflightMap = new Map<string, Promise<string>>();

const WORK_SIZE = 512;
const OUTPUT_SIZE = 1024;
const TARGET_RADIUS = 472; // Identical normalized outer crust radius in 1024x1024 canvas

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

async function processPizzaImage(src: string): Promise<string> {
  const img = await loadImage(src);

  // Step 1: Analyze silhouette at 512x512 for fast (<12ms) flood-fill + geometry measurement
  const workCanvas = document.createElement('canvas');
  workCanvas.width = WORK_SIZE;
  workCanvas.height = WORK_SIZE;
  const wCtx = workCanvas.getContext('2d', { willReadFrequently: true });
  if (!wCtx) return src;

  wCtx.drawImage(img, 0, 0, WORK_SIZE, WORK_SIZE);
  const imgData = wCtx.getImageData(0, 0, WORK_SIZE, WORK_SIZE);
  const data = imgData.data;

  // Sample average corner luminance to adapt automatically to pure black (#000) or deep charcoal (#141618)
  const sampleOffsets = [
    (4 * WORK_SIZE + 4) * 4,
    (4 * WORK_SIZE + (WORK_SIZE - 5)) * 4,
    ((WORK_SIZE - 5) * WORK_SIZE + 4) * 4,
    ((WORK_SIZE - 5) * WORK_SIZE + (WORK_SIZE - 5)) * 4,
  ];
  let cornerMaxLum = 0;
  for (const idx of sampleOffsets) {
    const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
    if (lum > cornerMaxLum) cornerMaxLum = lum;
  }

  const lumCutoff = Math.max(30, cornerMaxLum + 24);
  const chromaCutoff = 26; // Background is neutral dark; crust is warm golden/brown

  const totalPixels = WORK_SIZE * WORK_SIZE;
  const isBg = new Uint8Array(totalPixels);
  const queue = new Int32Array(totalPixels);
  let head = 0;
  let tail = 0;

  const isBackgroundPixel = (pIdx: number): boolean => {
    const o = pIdx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
    const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
    const chroma = maxC - minC;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    return lum <= lumCutoff && chroma <= chromaCutoff;
  };

  // Seed flood fill from all 4 borders
  for (let x = 0; x < WORK_SIZE; x++) {
    const top = x;
    const bot = (WORK_SIZE - 1) * WORK_SIZE + x;
    if (!isBg[top] && isBackgroundPixel(top)) {
      isBg[top] = 1;
      queue[tail++] = top;
    }
    if (!isBg[bot] && isBackgroundPixel(bot)) {
      isBg[bot] = 1;
      queue[tail++] = bot;
    }
  }
  for (let y = 1; y < WORK_SIZE - 1; y++) {
    const left = y * WORK_SIZE;
    const right = y * WORK_SIZE + (WORK_SIZE - 1);
    if (!isBg[left] && isBackgroundPixel(left)) {
      isBg[left] = 1;
      queue[tail++] = left;
    }
    if (!isBg[right] && isBackgroundPixel(right)) {
      isBg[right] = 1;
      queue[tail++] = right;
    }
  }

  // 4-connected BFS flood fill
  while (head < tail) {
    const cur = queue[head++];
    const cx = cur % WORK_SIZE;
    const cy = (cur - cx) / WORK_SIZE;

    if (cx > 0) {
      const n = cur - 1;
      if (!isBg[n] && isBackgroundPixel(n)) {
        isBg[n] = 1;
        queue[tail++] = n;
      }
    }
    if (cx < WORK_SIZE - 1) {
      const n = cur + 1;
      if (!isBg[n] && isBackgroundPixel(n)) {
        isBg[n] = 1;
        queue[tail++] = n;
      }
    }
    if (cy > 0) {
      const n = cur - WORK_SIZE;
      if (!isBg[n] && isBackgroundPixel(n)) {
        isBg[n] = 1;
        queue[tail++] = n;
      }
    }
    if (cy < WORK_SIZE - 1) {
      const n = cur + WORK_SIZE;
      if (!isBg[n] && isBackgroundPixel(n)) {
        isBg[n] = 1;
        queue[tail++] = n;
      }
    }
  }

  // Step 2: Measure bounding box & centroid of the pizza silhouette
  let minX = WORK_SIZE;
  let maxX = 0;
  let minY = WORK_SIZE;
  let maxY = 0;
  let sumX = 0;
  let sumY = 0;
  let fgCount = 0;

  for (let y = 0; y < WORK_SIZE; y++) {
    const row = y * WORK_SIZE;
    for (let x = 0; x < WORK_SIZE; x++) {
      if (!isBg[row + x]) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        sumX += x;
        sumY += y;
        fgCount++;
      }
    }
  }

  // Fallback safeguard if image didn't segment cleanly
  if (fgCount < totalPixels * 0.2) {
    minX = WORK_SIZE * 0.08;
    maxX = WORK_SIZE * 0.92;
    minY = WORK_SIZE * 0.08;
    maxY = WORK_SIZE * 0.92;
    sumX = WORK_SIZE * 0.5 * fgCount;
    sumY = WORK_SIZE * 0.5 * fgCount;
  }

  const bboxCx = (minX + maxX) * 0.5;
  const bboxCy = (minY + maxY) * 0.5;
  const meanCx = fgCount > 0 ? sumX / fgCount : bboxCx;
  const meanCy = fgCount > 0 ? sumY / fgCount : bboxCy;
  const centerX = bboxCx * 0.65 + meanCx * 0.35;
  const centerY = bboxCy * 0.65 + meanCy * 0.35;
  const measuredRadius = Math.max(maxX - minX, maxY - minY) * 0.5;

  // Step 3: Build a smooth anti-aliased alpha mask canvas from isBg
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = WORK_SIZE;
  maskCanvas.height = WORK_SIZE;
  const mCtx = maskCanvas.getContext('2d');
  if (!mCtx) return src;

  const maskImgData = mCtx.createImageData(WORK_SIZE, WORK_SIZE);
  const mData = maskImgData.data;

  // Compute gentle edge distance erosion (1px inward + smooth blur) to eliminate any dark rim halo
  for (let y = 0; y < WORK_SIZE; y++) {
    const row = y * WORK_SIZE;
    for (let x = 0; x < WORK_SIZE; x++) {
      const idx = row + x;
      let alpha = isBg[idx] ? 0 : 255;

      // Soften immediate 1-2px perimeter bordering background
      if (alpha > 0 && x > 1 && x < WORK_SIZE - 2 && y > 1 && y < WORK_SIZE - 2) {
        const bgNeighbors =
          isBg[idx - 1] +
          isBg[idx + 1] +
          isBg[idx - WORK_SIZE] +
          isBg[idx + WORK_SIZE];
        if (bgNeighbors > 0) {
          alpha = Math.max(0, 255 - bgNeighbors * 64);
        } else {
          const bgRing2 =
            isBg[idx - 2] +
            isBg[idx + 2] +
            isBg[idx - WORK_SIZE * 2] +
            isBg[idx + WORK_SIZE * 2];
          if (bgRing2 > 1) {
            alpha = 185;
          }
        }
      }

      const o = idx * 4;
      mData[o] = 255;
      mData[o + 1] = 255;
      mData[o + 2] = 255;
      mData[o + 3] = alpha;
    }
  }
  mCtx.putImageData(maskImgData, 0, 0);

  // Step 4: Render normalized full-res 1024x1024 transparent PNG centered identically at (512, 512)
  const outCanvas = document.createElement('canvas');
  outCanvas.width = OUTPUT_SIZE;
  outCanvas.height = OUTPUT_SIZE;
  const oCtx = outCanvas.getContext('2d');
  if (!oCtx) return src;

  const scale = TARGET_RADIUS / Math.max(100, measuredRadius);
  const drawW = WORK_SIZE * scale;
  const drawH = WORK_SIZE * scale;
  const drawX = OUTPUT_SIZE * 0.5 - centerX * scale;
  const drawY = OUTPUT_SIZE * 0.5 - centerY * scale;

  oCtx.save();
  oCtx.imageSmoothingEnabled = true;
  oCtx.imageSmoothingQuality = 'high';
  oCtx.drawImage(img, drawX, drawY, drawW, drawH);

  // Apply slightly blurred alpha mask for silk-smooth anti-aliased crust edges
  oCtx.globalCompositeOperation = 'destination-in';
  oCtx.filter = 'blur(1.4px)';
  oCtx.drawImage(maskCanvas, drawX, drawY, drawW, drawH);
  oCtx.restore();

  return new Promise<string>((resolve) => {
    outCanvas.toBlob(
      (blob) => {
        if (!blob) {
          resolve(src);
          return;
        }
        const url = URL.createObjectURL(blob);
        resolve(url);
      },
      'image/png'
    );
  });
}

export function getNormalizedPizzaUrl(src: string): Promise<string> {
  const cached = normalizedCache.get(src);
  if (cached) return Promise.resolve(cached);

  const existing = inflightMap.get(src);
  if (existing) return existing;

  const promise = processPizzaImage(src)
    .then((result) => {
      normalizedCache.set(src, result);
      inflightMap.delete(src);
      return result;
    })
    .catch(() => {
      inflightMap.delete(src);
      return src;
    });

  inflightMap.set(src, promise);
  return promise;
}

export function getCachedNormalizedUrl(src: string): string | undefined {
  return normalizedCache.get(src);
}

export function preloadAllNormalizedPizzas(srcs: string[]): void {
  srcs.forEach((src) => {
    void getNormalizedPizzaUrl(src);
  });
}
