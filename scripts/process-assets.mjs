import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const HERO_SRC = '/Users/younes/Desktop/SingleVisual/95b27910-8eb4-42ff-874d-2f3e6bbb27ca.png';
const GREEN_SRC = '/Users/younes/.gemini/antigravity/brain/a2e8f687-8eac-4b52-af67-c1ddb1f9de43/.user_uploaded/media_1797265257607_e39c9b49.jpg';
const LOGO_SRC = '/Volumes/Extreme Pro/00-Younes Ouchahid/Single Visual/SingleVisual/logo_single_Vidual-removebg-preview.png';
const OBS_SRC = '/Users/younes/.gemini/antigravity/brain/a2e8f687-8eac-4b52-af67-c1ddb1f9de43/.user_uploaded/media_1797423286401_9e9ee1fe.png';

const OUT_DIR = '/Volumes/Extreme Pro/00-Younes Ouchahid/Single Visual/portfolio/public/images';
const SKILLS_DIR = path.join(OUT_DIR, 'skills');
fs.mkdirSync(SKILLS_DIR, { recursive: true });

function rgbToHsv(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  const s = max === 0 ? 0 : d / max;
  const v = max;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, s, v];
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

async function processHeroPortrait() {
  // Keep original orientation (already facing/angled right) as requested!
  await sharp(HERO_SRC)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 92 })
    .toFile(path.join(OUT_DIR, 'hero-portrait.webp'));

  console.log('Saved hero-portrait.webp (right-facing)');
}

async function processGreenScreenPortrait() {
  const { data, info } = await sharp(GREEN_SRC)
    .flop() // Flipped so subject faces right
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const alphaBuf = new Float32Array(width * height);

  for (let i = 0; i < width * height; i++) {
    const idx = i * channels;
    const r = data[idx] / 255;
    const g = data[idx + 1] / 255;
    const b = data[idx + 2] / 255;

    const [h, s, v] = rgbToHsv(r, g, b);
    const maxRB = Math.max(r * 0.96, b * 1.04);
    const greenExcess = g - maxRB;

    let alpha = 1.0;
    if (h >= 70 && h <= 165 && s > 0.22 && v > 0.14 && greenExcess > 0.025) {
      const hueFactor = 1.0 - smoothstep(10, 48, Math.abs(h - 115));
      const satFactor = smoothstep(0.20, 0.45, s);
      const excessFactor = smoothstep(0.025, 0.135, greenExcess);
      alpha = 1.0 - hueFactor * satFactor * excessFactor;
    }

    alphaBuf[i] = Math.max(0, Math.min(1, alpha));

    if (h >= 65 && h <= 170 && g > Math.max(r, b)) {
      const spillLimit = (r * 0.55 + b * 0.45) + 0.02;
      const clampedG = Math.min(g, spillLimit + Math.max(0, g - spillLimit) * 0.08);
      data[idx + 1] = Math.round(Math.max(0, Math.min(255, clampedG * 255)));

      if (alpha < 0.95 && alpha > 0.05) {
        data[idx] = Math.round(data[idx] * 0.85);
        data[idx + 1] = Math.round(data[idx + 1] * 0.85);
        data[idx + 2] = Math.round(data[idx + 2] * 0.85);
      }
    }
  }

  const cleanedAlpha = new Uint8Array(width * height);
  for (let y = 2; y < height - 2; y++) {
    for (let x = 2; x < width - 2; x++) {
      const i = y * width + x;
      const a = alphaBuf[i];
      if (a <= 0.10) {
        cleanedAlpha[i] = 0;
        continue;
      }
      if (a < 0.92) {
        let solidNeighbors = 0;
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            if (alphaBuf[(y + dy) * width + (x + dx)] > 0.5) solidNeighbors++;
          }
        }
        if (solidNeighbors < 5) {
          cleanedAlpha[i] = 0;
          continue;
        }
      }
      if (a < 0.98) {
        let minNeighbor = 1.0;
        let sum = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const na = alphaBuf[(y + dy) * width + (x + dx)];
            if (na < minNeighbor) minNeighbor = na;
            sum += na;
          }
        }
        const refined = Math.min(a, (sum / 9) * 0.65 + minNeighbor * 0.35);
        cleanedAlpha[i] = refined < 0.12 ? 0 : Math.round(refined * 255);
      } else {
        cleanedAlpha[i] = 255;
      }
    }
  }

  for (let i = 0; i < width * height; i++) {
    data[i * channels + 3] = cleanedAlpha[i];
  }

  const cropped = await sharp(data, { raw: { width, height, channels } })
    .extract({ left: 4, top: 4, width: width - 8, height: height - 8 })
    .png()
    .toBuffer();

  // Trim horizontal & top transparent space so subject is large & dead-center
  await sharp(cropped)
    .trim({ threshold: 10 })
    .resize({ width: 960, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'about-portrait.png'));

  console.log('Saved about-portrait.png (trimmed, centered, bigger)');
}

async function processSiteLogoAndObs() {
  // Trim official SingleVisual logo cleanly
  await sharp(LOGO_SRC)
    .ensureAlpha()
    .trim({ threshold: 10 })
    .resize({ height: 220, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'singlevisual-logo.png'));

  // Prepare crisp OBS Studio icon
  await sharp(OBS_SRC)
    .ensureAlpha()
    .trim({ threshold: 10 })
    .resize({ width: 256, height: 256, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(SKILLS_DIR, 'obs-logo.png'));

  console.log('Saved singlevisual-logo.png and skills/obs-logo.png');
}

await processHeroPortrait();
await processGreenScreenPortrait();
await processSiteLogoAndObs();
