/**
 * Build-time validation for Maritime Chokepoints data & quiz invariants.
 * Run with: node scripts/validate-chokepoints.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const dataPath = path.resolve('src/data/maps/maritime-chokepoints.ts');
const src = fs.readFileSync(dataPath, 'utf8');

// 1. Check unique slugs & valid latLon bounds
const slugMatches = [...src.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const uniqueSlugs = new Set(slugMatches);
if (slugMatches.length === 0) {
  console.error('FAIL: No chokepoint slugs found.');
  process.exit(1);
}
if (slugMatches.length !== uniqueSlugs.size) {
  console.error('FAIL: Duplicate slugs detected:', slugMatches);
  process.exit(1);
}

const latLonMatches = [...src.matchAll(/latLon:\s*\[\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\]/g)];
if (latLonMatches.length !== slugMatches.length) {
  console.error(`FAIL: Expected ${slugMatches.length} latLon entries, found ${latLonMatches.length}.`);
  process.exit(1);
}
for (const m of latLonMatches) {
  const lat = Number(m[1]);
  const lon = Number(m[2]);
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    console.error(`FAIL: Out-of-range latLon [${lat}, ${lon}]`);
    process.exit(1);
  }
}

// 2. Check no duplicate connected water-body pairs (prevents ambiguous quiz questions)
const connectMatches = [...src.matchAll(/connects:\s*\[\s*'([^']+)'\s*,\s*'([^']+)'\s*\]/g)];
const seenPairs = new Set();
for (const m of connectMatches) {
  const key = [m[1].toLowerCase().trim(), m[2].toLowerCase().trim()].sort().join('||');
  if (seenPairs.has(key)) {
    console.error(`FAIL: Duplicate connects pair detected (ambiguous quiz answer): ${key}`);
    process.exit(1);
  }
  seenPairs.add(key);
}

// 3. Validate pyqIds if an exported PYQ list exists
const pyqIdsInData = [...src.matchAll(/pyqIds:\s*\[([^\]]*)\]/g)]
  .flatMap((m) => m[1].split(',').map((s) => s.trim()).filter(Boolean).map(Number));
const exportedPyqPath = path.resolve('src/data/pyq-ids.json');
if (pyqIdsInData.length === 0) {
  console.log('INFO: pyqIds is empty on all entries — skipping PYQ existence check.');
} else if (!fs.existsSync(exportedPyqPath)) {
  console.log(`INFO: Exported PYQ list not found at ${exportedPyqPath} — skipping pyqIds existence check.`);
} else {
  const validIds = new Set(JSON.parse(fs.readFileSync(exportedPyqPath, 'utf8')));
  const invalid = pyqIdsInData.filter((id) => !validIds.has(id));
  if (invalid.length > 0) {
    console.error('FAIL: Unknown pyqIds not present in PYQ export:', invalid);
    process.exit(1);
  }
}

console.log(`PASS: Validated ${slugMatches.length} chokepoint entries (unique slugs, valid latLon, unambiguous connects pairs).`);
