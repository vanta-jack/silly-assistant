#!/usr/bin/env node
/**
 * Hydrates skills/ff5.8-configure/assets/configure.html directly from the
 * immutable reference JSONs (via scripts/source-fidelity.manifest.json),
 * canonical skills/ff5.8-*-/SKILL.md files, and assets/presets.json.
 *
 * Guarantees 100% verbatim source preservation and zero drift.
 */

import fs from 'node:fs';
import path from 'node:path';
import { applyMechanicalTransforms } from './audit-source-fidelity.mjs';

const REPO_ROOT = process.cwd();
const manifest = JSON.parse(
  fs.readFileSync(path.resolve(REPO_ROOT, 'scripts/source-fidelity.manifest.json'), 'utf8')
);

function loadSourceMap(relPath) {
  const data = JSON.parse(fs.readFileSync(path.resolve(REPO_ROOT, relPath), 'utf8'));
  const map = new Map();
  for (const p of data.prompts || []) {
    if (p && typeof p.identifier === 'string') map.set(p.identifier, p.content || '');
  }
  return map;
}

function safeJsonForScript(value) {
  return JSON.stringify(value, null, 2).replace(/<\//g, '<\\/');
}

function replaceBlock(html, startMarker, endMarker, varName, value) {
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error(`Missing marker pair ${startMarker} .. ${endMarker}`);
  }
  const injected = `${startMarker}\n    const ${varName} = ${safeJsonForScript(value)};\n    `;
  return html.slice(0, startIdx) + injected + html.slice(endIdx);
}

const sourceMaps = {};
for (const [k, rel] of Object.entries(manifest.sources)) {
  sourceMaps[k] = loadSourceMap(rel);
}

const sourceBlocks = {};
for (const [family, blockMap] of Object.entries(manifest.configureBlocks)) {
  sourceBlocks[family] = {};
  for (const [slotKey, spec] of Object.entries(blockMap)) {
    const raw = sourceMaps[family].get(spec.identifier);
    if (raw === undefined) {
      throw new Error(`Missing prompt "${spec.identifier}" in ${manifest.sources[family]}`);
    }
    sourceBlocks[family][slotKey] = applyMechanicalTransforms(raw, spec.transforms);
  }
}

const skillMdMap = {};
for (const [skillId, relPath] of Object.entries(manifest.skillFiles)) {
  skillMdMap[skillId] = fs.readFileSync(path.resolve(REPO_ROOT, relPath), 'utf8').replace(/\r\n/g, '\n');
}

const initialPresets = JSON.parse(
  fs.readFileSync(path.resolve(REPO_ROOT, manifest.presetsJson), 'utf8')
);

const htmlPath = path.resolve(REPO_ROOT, manifest.configureHtml);
let html = fs.readFileSync(htmlPath, 'utf8');
html = replaceBlock(html, '// __SOURCE_BLOCKS_START__', '// __SOURCE_BLOCKS_END__', 'SOURCE_BLOCKS', sourceBlocks);
html = replaceBlock(html, '// __SKILL_MD_START__', '// __SKILL_MD_END__', 'SKILL_MD', skillMdMap);
html = replaceBlock(html, '// __INITIAL_PRESETS_START__', '// __INITIAL_PRESETS_END__', 'INITIAL_PRESETS', initialPresets);

fs.writeFileSync(htmlPath, html, 'utf8');
console.log(`Synced ${manifest.configureHtml} (${html.length.toLocaleString()} bytes) with verbatim source blocks, SKILL.md files, and presets.json.`);
