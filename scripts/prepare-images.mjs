/**
 * Prepares the Nomad IPTV images (run: node scripts/prepare-images.mjs).
 * Player captures (D:/iptv img/player): top 58px (app title bar) cropped, upscaled to 1920px wide (lanczos3 + light sharpen), WebP q92.
 * Poster strip (D:/iptv img/movie + filem): 240x360 WebP q90.
 * Hero = public/images/sections/nm-hero-family.webp: Pexels photo 12788649 (free licence),
 * https://www.pexels.com/photo/family-watching-tv-together-12788649/ ; cropped to a wide band, mirrored, 2400px wide, sharpen 0.6, WebP q90.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, 'public', 'images', ...p);
const DIR = 'D:/iptv img/player';
const list = fs.readdirSync(DIR).filter((f) => !/181850|182157/.test(f));
for (const d of ['player', 'sections', 'blog', 'posters']) await mkdir(out(d), { recursive: true });

const screens = {
  'nm-netflix-movies': 0, 'nm-uk-sports': 1, 'nm-cbs-network': 2, 'nm-nfl-replay': 3, 'nm-mlb-night': 4,
  'nm-nba-summer': 5, 'nm-news-network': 6, 'nm-film-mercy': 8, 'nm-film-spiderman': 9, 'nm-snoopy-special': 10,
};
const sizes = {};
for (const [name, idx] of Object.entries(screens)) {
  const src = `${DIR}/${list[idx]}`;
  const meta = await sharp(src).metadata();
  const cropped = await sharp(src).extract({ left: 0, top: 58, width: meta.width, height: meta.height - 58 }).toBuffer();
  const info = await sharp(cropped).resize({ width: 1920, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 92 }).toFile(out('player', `${name}.webp`));
  sizes[name] = [info.width, info.height];
}
await writeFile(path.join(root, 'src', 'data', 'screen-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);

const posters = [
  'movie/7R05LaU8Em2zN0LaAqEZMVCx3wb.webp', 'movie/8iFUWLKBAWDrJ9rOunscgIDrGQ1.webp', 'movie/c987gxFjXqYOxZEZKcTkS1ONTWH.webp',
  'movie/hFborW6HmffKL05GIWlkTFdvVpN.webp', 'movie/iLhi3wqsLOdHB61vySJRm7y09XS.webp', 'movie/iwCeOpuBtuTP1kLosqgniey5OvX.webp',
  'movie/Lanterns-S01E.jpg', 'movie/Mutiny-2026.jpg', 'movie/OBX-S05.jpg', 'movie/SMBND-2026-5.jpg', 'movie/zqxIT48mWFsC4NSjGEHAcp1pjEo.webp',
  'movie/فيلم-Demon-Slayer-Infinity-Castle-2025-مترجم.jpg', 'movie/فيلم-Evil-Dead-Burn-2026-مترجم.jpg', 'movie/فيلم-The-Last-House-2026-مترجم.jpg',
  'movie/مسلسل-From-الموسم-الرابع-مترجم-كامل.jpg', 'movie/مسلسل-House-of-The-Dragon-الموسم-الثالث.jpg', 'movie/مسلسل-Reacher-الموسم-الرابع-مترجم-كامل.jpg',
  'filem/8f516efb87c6d10460e585bb938d8fe1.jpg', 'filem/new-movie13-e1736575043741.jpg.webp', 'filem/new-movie20-e1736575123747.jpg.webp',
  'filem/new-movie3-e1736574911385.jpg.webp', 'filem/original-e1736575215311.jpg.webp',
];
for (let i = 0; i < posters.length; i++) {
  await sharp(`D:/iptv img/${posters[i]}`).resize(240, 360, { fit: 'cover', kernel: 'lanczos3' }).sharpen({ sigma: 0.4 }).webp({ quality: 90 }).toFile(out('posters', `nm-poster-${String(i + 1).padStart(2, '0')}.webp`));
}
console.log('done', posters.length);
