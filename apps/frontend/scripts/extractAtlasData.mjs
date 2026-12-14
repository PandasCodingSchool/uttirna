#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');

const candidates = [
  path.join(repoRoot, 'reference', 'india-3d-atlas.html'),
  path.join(repoRoot, 'india-3d-atlas.html'),
];

const sourcePath = candidates.find((p) => fs.existsSync(p));
if (!sourcePath) {
  console.error('Could not find india-3d-atlas.html in reference/ or repo root.');
  process.exit(1);
}

const html = fs.readFileSync(sourcePath, 'utf8');
const match = html.match(/^const D=(\{.+\});$/m);
if (!match) {
  console.error('Could not locate `const D={...};` in', sourcePath);
  process.exit(1);
}

const D = JSON.parse(match[1]);

const CATEGORIES = [
  'rivers',
  'lakes',
  'parks',
  'sanct',
  'passes',
  'peaks',
  'dams',
  'ramsar',
  'bio',
  'tiger',
];

const outDir = path.resolve(__dirname, '../public/data/atlas');
fs.mkdirSync(outDir, { recursive: true });

const writeJson = (filename, data) => {
  const target = path.join(outDir, filename);
  fs.writeFileSync(target, JSON.stringify(data));
  return fs.statSync(target).size;
};

// 1. Terrain (grid, elev, india)
const terrainBytes = writeJson('terrain.json', {
  grid: D.grid,
  elev: D.elev,
  india: D.india,
});

// 2. Borders (states, stateShapes)
const bordersBytes = writeJson('borders.json', {
  states: D.states,
  stateShapes: D.stateShapes,
});

// 3. One static file per category + exact counts metadata
const counts = {};
for (const cat of CATEGORIES) {
  if (!Array.isArray(D[cat])) {
    console.error(`Missing or non-array category "${cat}" in prototype data.`);
    process.exit(1);
  }
  const bytes = writeJson(`${cat}.json`, D[cat]);
  counts[cat] = D[cat].length;
  console.log(`Extracted ${cat}.json: ${D[cat].length} items (${bytes} bytes)`);
}

const metaBytes = writeJson('meta.json', { counts });
console.log(`Extracted terrain.json (${terrainBytes} bytes), borders.json (${bordersBytes} bytes), meta.json (${metaBytes} bytes)`);
console.log('Total feature items:', Object.values(counts).reduce((a, b) => a + b, 0));
