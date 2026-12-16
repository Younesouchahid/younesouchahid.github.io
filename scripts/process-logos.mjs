import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const SRC_DIR = '/Volumes/Extreme Pro/Antigravity/Logos';
const OUT_DIR = '/Volumes/Extreme Pro/00-Younes Ouchahid/Single Visual/portfolio/public/images/logos';

fs.mkdirSync(OUT_DIR, { recursive: true });

async function removeBgAndPrep(filePath, mode) {
  const img = sharp(filePath).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  for (let i = 0; i < width * height; i++) {
    const idx = i * channels;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];

    if (mode === 'white-bg') {
      // Remove white/near-white background smoothly
      const lum = (r + g + b) / 3;
      if (lum > 235) {
        data[idx + 3] = 0;
      } else if (lum > 190) {
        const alpha = Math.round(((235 - lum) / 45) * 255);
        data[idx + 3] = Math.min(data[idx + 3], alpha);
      }
    } else if (mode === 'invert-white-text') {
      // Keep existing alpha, turn white/near-white opaque pixels into dark ink (#141012)
      const lum = (r + g + b) / 3;
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      if (data[idx + 3] > 20 && lum > 175 && sat < 35) {
        data[idx] = 20;
        data[idx + 1] = 16;
        data[idx + 2] = 18;
      }
    } else if (mode === 'black-bg-invert-white') {
      // Remove black background and convert white letters to crisp dark ink while keeping colored accents (green >>)
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;

      if (maxC < 28) {
        data[idx + 3] = 0;
      } else if (maxC < 75 && sat < 0.25) {
        const alpha = Math.round(((maxC - 28) / 47) * 255);
        data[idx + 3] = Math.min(data[idx + 3], alpha);
        data[idx] = 20;
        data[idx + 1] = 16;
        data[idx + 2] = 18;
      } else if (sat < 0.22 && minC > 135) {
        // White/gray text -> convert to dark ink (#141012)
        data[idx] = 20;
        data[idx + 1] = 16;
        data[idx + 2] = 18;
      } else if (g > r + 40 && g > b + 40) {
        // Boost green slightly so it pops cleanly on white badge
        data[idx] = Math.max(0, r - 20);
        data[idx + 1] = Math.min(255, Math.round(g * 0.82));
        data[idx + 2] = Math.max(0, b - 10);
      }
    }
  }

  return sharp(data, { raw: { width, height, channels } }).png().toBuffer();
}

const LOGOS = [
  { file: '20230530172422.CCFKQY.png', out: 'doubletree.png', mode: 'alpha', scaleBias: 1.06 },
  { file: 'BPMC_CAR_Logo.png', out: 'banque-populaire.png', mode: 'alpha', scaleBias: 0.96 },
  { file: 'MGE-2026.a2fb1fbd.png', out: 'mge.png', mode: 'invert-white-text', scaleBias: 0.96 },
  { file: 'Radio_2M_logo.png', out: 'radio-2m.png', mode: 'alpha-upscale', scaleBias: 0.84 },
  { file: 'Logo-GEEK-Maroc.png', out: 'geek-maroc.png', mode: 'alpha', scaleBias: 1.0 },
  { file: 'images.png', out: 'mim-textile.png', mode: 'white-bg', scaleBias: 1.04 },
  { file: 'images-1.png', out: 'true-gamers.png', mode: 'black-bg-invert-white', scaleBias: 0.84 },
  { file: 'logo-plein.webp', out: 'brand-arch.png', mode: 'alpha', scaleBias: 0.96 },
];

const CANVAS_W = 600;
const CANVAS_H = 300;
const BASE_MAX_W = 450;
const BASE_MAX_H = 225;

for (const item of LOGOS) {
  const srcPath = path.join(SRC_DIR, item.file);
  let buf;

  if (item.mode === 'white-bg' || item.mode === 'black-bg-invert-white' || item.mode === 'invert-white-text') {
    buf = await removeBgAndPrep(srcPath, item.mode);
  } else {
    buf = await sharp(srcPath).ensureAlpha().png().toBuffer();
  }

  // Trim transparent outer margins strictly to artwork bounding box
  let trimmed = await sharp(buf).trim({ threshold: 10 }).toBuffer({ resolveWithObject: true });

  // Upscale low-res artwork cleanly before fitting
  if (trimmed.info.width < 500 && trimmed.info.height < 500) {
    const upFactor = Math.ceil(600 / Math.max(trimmed.info.width, trimmed.info.height));
    trimmed = await sharp(trimmed.data)
      .resize({
        width: trimmed.info.width * upFactor,
        height: trimmed.info.height * upFactor,
        kernel: 'lanczos3',
      })
      .sharpen({ sigma: 0.85, m1: 0.6, m2: 1.2 })
      .toBuffer({ resolveWithObject: true });
  }

  // Optical weight balancing: fit inside uniform safe box adjusted by scaleBias
  const maxW = Math.round(BASE_MAX_W * item.scaleBias);
  const maxH = Math.round(BASE_MAX_H * item.scaleBias);

  const fitted = await sharp(trimmed.data)
    .resize({
      width: maxW,
      height: maxH,
      fit: 'inside',
      kernel: 'lanczos3',
    })
    .toBuffer();

  // Place centered onto uniform 600x300 transparent canvas so every logo renders 100% aligned
  await sharp({
    create: {
      width: CANVAS_W,
      height: CANVAS_H,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: fitted, gravity: 'centre' }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, item.out));

  console.log(`Processed ${item.file} -> ${item.out} (trimmed ${trimmed.info.width}x${trimmed.info.height})`);
}
