#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const marketingDir = path.resolve(__dirname, '..');
const frontendAtlasDir = path.resolve(marketingDir, '../frontend/public/data/atlas');
const marketingAtlasDir = path.resolve(marketingDir, 'public/data/atlas');
const previewOutDir = path.resolve(marketingDir, 'public/images');

fs.mkdirSync(marketingAtlasDir, { recursive: true });
fs.mkdirSync(previewOutDir, { recursive: true });

// 1. Copy all extracted static atlas JSON files so apps/marketing serves /data/atlas/*.json standalone
for (const file of fs.readdirSync(frontendAtlasDir)) {
  if (file.endsWith('.json')) {
    fs.copyFileSync(path.join(frontendAtlasDir, file), path.join(marketingAtlasDir, file));
  }
}

// 2. Generate lightweight static SVG relief/outline map of India from terrain.json + borders.json
const terrain = JSON.parse(fs.readFileSync(path.join(marketingAtlasDir, 'terrain.json'), 'utf8'));
const borders = JSON.parse(fs.readFileSync(path.join(marketingAtlasDir, 'borders.json'), 'utf8'));

const { lon0, lat0, lon1, lat1 } = terrain.grid;
const W = 640;
const H = Math.round((W * (lat1 - lat0)) / ((lon1 - lon0) * 0.92));

const px = (lon) => (((lon - lon0) / (lon1 - lon0)) * W).toFixed(1);
const py = (lat) => (((lat1 - lat) / (lat1 - lat0)) * H).toFixed(1);

// Simplify dense polygon rings slightly (~0.08 deg) to keep SVG under 30 KB for instant mobile LCP
function ringToPath(ring, minStepDeg = 0.08, close = true) {
  const pts = [];
  let prev = null;
  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    if (!prev || i === ring.length - 1 || Math.hypot(lon - prev[0], lat - prev[1]) >= minStepDeg) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'}${px(lon)} ${py(lat)}`);
      prev = [lon, lat];
    }
  }
  if (pts.length < 2) return '';
  return close ? `${pts.join('')}Z` : pts.join('');
}

const indiaPath = terrain.india.map((r) => ringToPath(r, 0.07, true)).filter(Boolean).join(' ');
const statePaths = borders.states.map((r) => ringToPath(r, 0.09, false)).filter(Boolean).join(' ');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Map of India with state boundaries">
  <defs>
    <radialGradient id="bg" cx="60%" cy="42%" r="65%">
      <stop offset="0%" stop-color="#E3F3F1"/>
      <stop offset="70%" stop-color="#B7DBD7"/>
      <stop offset="100%" stop-color="#9ECAC6"/>
    </radialGradient>
    <linearGradient id="land" x1="25%" y1="0%" x2="70%" y2="100%">
      <stop offset="0%" stop-color="#D7E6D4"/>
      <stop offset="28%" stop-color="#9AC08A"/>
      <stop offset="68%" stop-color="#7EA975"/>
      <stop offset="100%" stop-color="#6A9868"/>
    </linearGradient>
    <filter id="drop" x="-8%" y="-8%" width="116%" height="118%">
      <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#10222C" flood-opacity="0.18"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <g filter="url(#drop)">
    <path d="${indiaPath}" fill="url(#land)" fill-rule="evenodd" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
  </g>
  <path d="${statePaths}" fill="none" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const svgPath = path.join(previewOutDir, 'india-atlas-preview.svg');
fs.writeFileSync(svgPath, svg);
console.log(`Synced ${fs.readdirSync(marketingAtlasDir).length} JSON files to public/data/atlas and generated india-atlas-preview.svg (${fs.statSync(svgPath).size} bytes, ${W}x${H}).`);
