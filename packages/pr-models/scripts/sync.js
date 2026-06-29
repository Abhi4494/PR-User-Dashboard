'use strict';
/**
 * Generate this package from the SOURCE-OF-TRUTH models in procurementResourceApi.
 *
 * One-way: reads server/models/*.js + index.js, writes them into the package root,
 * and rewrites index.js into a connection-agnostic factory `initModels(sequelize)`.
 *
 * The source project is NEVER modified. Run from the package root: `npm run sync`
 *
 * Override the source path with:
 *   SRC_MODELS=/abs/path/to/server/models node scripts/sync.js
 *
 * NOTE: this script lives in scripts/ (NOT the package root) so the factory's
 * directory auto-loader never tries to load it as a model.
 */
const fs = require('fs');
const path = require('path');

// Load the consuming service's .env (4 levels up: packages/pr-models/scripts ->
// PRUserDashboard root) so SRC_MODELS can be configured there. Best-effort: if
// dotenv or the file is absent, fall back to shell env / the default path below.
try {
  require('dotenv').config({
    path: path.resolve(__dirname, '../../../.env'),
  });
} catch (_) {
  /* dotenv not installed — rely on process.env / default */
}

const ROOT = path.resolve(__dirname, '..'); // the package root (destination)
// SRC_MODELS may be absolute or relative to this script's directory.
const SRC = path.resolve(
  __dirname,
  process.env.SRC_MODELS || '../../../../procurementResourceApi/server/models'
);

if (!fs.existsSync(path.join(SRC, 'index.js'))) {
  console.error(`x Source models not found at: ${SRC}`);
  console.error('  Set SRC_MODELS to the absolute path of server/models.');
  process.exit(1);
}

// 1. Copy every model file (except index.js, which we regenerate).
const srcFiles = fs
  .readdirSync(SRC)
  .filter((f) => f.endsWith('.js') && f !== 'index.js');

for (const f of srcFiles) {
  fs.copyFileSync(path.join(SRC, f), path.join(ROOT, f));
}

// 2. Remove stale model files in the root that were deleted from the source.
const keep = new Set(srcFiles);
for (const f of fs.readdirSync(ROOT)) {
  if (f.endsWith('.js') && f !== 'index.js' && !keep.has(f)) {
    fs.unlinkSync(path.join(ROOT, f));
    console.log(`  - removed stale ${f}`);
  }
}

// 3. Regenerate index.js as a factory from the source index.js.
let src = fs.readFileSync(path.join(SRC, 'index.js'), 'utf8');

function mustReplace(label, re, replacement) {
  if (!re.test(src)) {
    console.error(`x sync transform failed: "${label}" anchor not found.`);
    console.error('  The source index.js structure changed - update scripts/sync.js.');
    process.exit(1);
  }
  src = src.replace(re, replacement);
}

// 3a. Strip config require + connection creation; open the factory.
mustReplace(
  'header/connection',
  /const Sequelize = require\('sequelize'\);[\s\S]*?\r?\n\}\r?\n/,
  "const Sequelize = require('sequelize');\n" +
    'const basename = path.basename(__filename);\n\n' +
    'module.exports = function initModels(sequelize) {\n' +
    'const db = {};\n'
);

// 3b. Remove the authenticate()/banner block.
mustReplace('authenticate-banner', /sequelize\.authenticate\(\)[\s\S]*?\}\);\r?\n/, '');

// 3c. Close the factory.
mustReplace('module.exports', /module\.exports = db;\s*$/, 'return db;\n};\n');

fs.writeFileSync(path.join(ROOT, 'index.js'), src);

console.log(`OK Synced ${srcFiles.length} model files from:\n  ${SRC}`);
console.log('OK Regenerated index.js as factory.');
