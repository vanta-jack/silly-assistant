#!/usr/bin/env node
/**
 * Layer 1 deterministic source-fidelity audit.
 *
 * Verifies:
 *  1. Every retained prompt block in configure.html (SOURCE_BLOCKS) and every
 *     standalone extracted SKILL.md matches the immutable reference JSON under
 *     ff-5.8/docs/references/ verbatim after applying ONLY manifest-authorized
 *     mechanical transforms (strip ST comments/macros).
 *  2. Zero unsolicited adaptation signatures appear in user-facing skill files.
 *  3. Embedded SKILL_MD and INITIAL_PRESETS inside configure.html are 100%
 *     byte-identical to the canonical files under skills/ff5.8-*.
 *
 * Zero external dependencies — requires Node.js 20+.
 */

import fs from 'node:fs';
import path from 'node:path';

const REPO_ROOT = process.cwd();
const IS_GITHUB_ACTIONS = process.env.GITHUB_ACTIONS === 'true';
const MANIFEST_PATH = path.resolve(REPO_ROOT, 'scripts/source-fidelity.manifest.json');

export function applyMechanicalTransforms(raw, transforms) {
  let out = String(raw || '').replace(/\r\n/g, '\n');
  for (const t of transforms) {
    if (t === 'stripStComments') {
      out = out.replace(/\{\{\/\/[\s\S]*?\}\}/g, '');
    } else if (t === 'stripTrim') {
      out = out.replace(/\{\{trim\}\}/g, '');
    } else if (t === 'stripSetvar') {
      out = out.replace(/\{\{setvar::[\s\S]*?\}\}/g, '');
    } else if (t === 'stripGetvar') {
      out = out.replace(/\{\{getvar::[\s\S]*?\}\}/g, '');
    } else if (t === 'stripRoll') {
      out = out.replace(/\{\{roll::[\s\S]*?\}\}/g, '');
    } else if (t === 'normalizeWhitespace') {
      out = out.replace(/\n{3,}/g, '\n\n').trim();
    } else {
      throw new Error(`Unknown mechanical transform "${t}" in manifest`);
    }
  }
  return out;
}

function loadSourcePromptMap(relFile) {
  const full = path.resolve(REPO_ROOT, relFile);
  const data = JSON.parse(fs.readFileSync(full, 'utf8'));
  const map = new Map();
  for (const p of data.prompts || []) {
    if (p && typeof p.identifier === 'string') {
      map.set(p.identifier, p.content || '');
    }
  }
  return map;
}

function extractMarkedJson(html, startMarker, endMarker, label) {
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error(`Missing marker pair ${startMarker} .. ${endMarker} for ${label}`);
  }
  const chunk = html.slice(startIdx + startMarker.length, endIdx).trim();
  const eqIdx = chunk.indexOf('=');
  if (eqIdx === -1) {
    throw new Error(`Expected variable assignment inside ${label} marker block`);
  }
  let rhs = chunk.slice(eqIdx + 1).trim();
  if (rhs.endsWith(';')) rhs = rhs.slice(0, -1).trim();
  // Unescape HTML-safe </script escaping before JSON.parse
  rhs = rhs.replace(/<\\\//g, '</');
  return JSON.parse(rhs);
}

function stripFrontmatter(md) {
  const normalized = md.replace(/\r\n/g, '\n');
  const m = normalized.match(/^---\n[\s\S]*?\n---\n*/);
  return (m ? normalized.slice(m[0].length) : normalized).trim();
}

const UNSOLICITED_ADAPTATION_RULES = [
  {
    id: 'unsolicited-assistant-scope',
    pattern: /\b(?:Assistant\s+Scope|assistant_scope|Mode\s+Scope\s+Guard|scope_guard)\b/g,
    message: 'Unsolicited Assistant Scope / Mode Scope Guard spliced into user-facing file',
  },
  {
    id: 'unsolicited-brainstorming-critique',
    pattern: /\b(?:Human-Factors|Stakeholder\s+Critique|stakeholder\s+scenario|product\s+UX|Brainstorming\s+Mode|Character\s+Dossier)\b/gi,
    message: 'Unsolicited fabricated brainstorming/stakeholder section detected',
  },
  {
    id: 'unsolicited-assistant-slop',
    pattern: /\b(?:assistantSlop|Assistant\s+Slop|delve,\s*tapestry|anti-mind-reading)\b/gi,
    message: 'Unsolicited fabricated assistant-slop list or epistemic adaptation detected',
  },
  {
    id: 'unsolicited-banned-names',
    pattern: /\b(?:Marcus\s+Vance|Seraphina,\s*Aria,\s*Lyra,\s*Kael)\b/gi,
    message: 'Unsolicited invented banned names added beyond source preset',
  },
];

function scanUnsolicitedSignatures(relPath, violations) {
  const full = path.resolve(REPO_ROOT, relPath);
  if (!fs.existsSync(full)) return;
  const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    for (const rule of UNSOLICITED_ADAPTATION_RULES) {
      rule.pattern.lastIndex = 0;
      let match;
      while ((match = rule.pattern.exec(lines[i])) !== null) {
        violations.push({
          file: relPath,
          line: i + 1,
          rule: rule.id,
          message: `${rule.message}: "${match[0]}"`,
        });
      }
    }
  }
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const violations = [];

  const sourceMaps = {};
  for (const [key, relFile] of Object.entries(manifest.sources)) {
    sourceMaps[key] = loadSourcePromptMap(relFile);
  }

  // 1. Verify standalone extracted SKILL.md files match verbatim source JSON
  for (const entry of manifest.standaloneSkillBlocks) {
    const raw = sourceMaps[entry.source].get(entry.identifier);
    if (raw === undefined) {
      violations.push({
        file: entry.targetFile,
        line: 1,
        rule: 'manifest-missing-source',
        message: `Source prompt "${entry.identifier}" not found in ${manifest.sources[entry.source]}`,
      });
      continue;
    }
    const expected = applyMechanicalTransforms(raw, entry.transforms);
    const actualFull = fs.readFileSync(path.resolve(REPO_ROOT, entry.targetFile), 'utf8');
    const actualBody = stripFrontmatter(actualFull);
    if (actualBody !== expected) {
      violations.push({
        file: entry.targetFile,
        line: 1,
        rule: 'verbatim-skill-mismatch',
        message: `Body of ${entry.targetFile} does not match verbatim source block "${entry.identifier}" (${entry.source}) after authorized mechanical transforms (expected ${expected.length} chars, got ${actualBody.length} chars)`,
      });
    }
  }

  // 2. Verify configure.html SOURCE_BLOCKS match verbatim source JSON
  const htmlRel = manifest.configureHtml;
  const htmlContent = fs.readFileSync(path.resolve(REPO_ROOT, htmlRel), 'utf8');

  let sourceBlocks;
  try {
    sourceBlocks = extractMarkedJson(
      htmlContent,
      '// __SOURCE_BLOCKS_START__',
      '// __SOURCE_BLOCKS_END__',
      'SOURCE_BLOCKS'
    );
  } catch (err) {
    violations.push({ file: htmlRel, line: 1, rule: 'missing-source-blocks', message: err.message });
    sourceBlocks = null;
  }

  if (sourceBlocks) {
    for (const [family, blockMap] of Object.entries(manifest.configureBlocks)) {
      const actualFamily = sourceBlocks[family] || {};
      for (const [slotKey, spec] of Object.entries(blockMap)) {
        const raw = sourceMaps[family].get(spec.identifier);
        if (raw === undefined) {
          violations.push({
            file: htmlRel,
            line: 1,
            rule: 'manifest-missing-source',
            message: `Source prompt "${spec.identifier}" not found in ${manifest.sources[family]}`,
          });
          continue;
        }
        const expected = applyMechanicalTransforms(raw, spec.transforms);
        const actual = typeof actualFamily[slotKey] === 'string'
          ? actualFamily[slotKey].replace(/\r\n/g, '\n')
          : undefined;
        if (actual !== expected) {
          violations.push({
            file: htmlRel,
            line: 1,
            rule: 'verbatim-block-mismatch',
            message: `SOURCE_BLOCKS.${family}.${slotKey} does not match verbatim source "${spec.identifier}" (expected ${expected.length} chars, got ${actual === undefined ? 'MISSING' : actual.length + ' chars'})`,
          });
        }
      }
      // Flag unexpected extra keys inside SOURCE_BLOCKS[family]
      for (const extraKey of Object.keys(actualFamily)) {
        if (!(extraKey in blockMap)) {
          violations.push({
            file: htmlRel,
            line: 1,
            rule: 'unmanifested-source-block',
            message: `Unmanifested block SOURCE_BLOCKS.${family}.${extraKey} found in ${htmlRel}`,
          });
        }
      }
    }
  }

  // 3. Verify embedded SKILL_MD and INITIAL_PRESETS match canonical repo files byte-for-byte
  try {
    const embeddedSkills = extractMarkedJson(
      htmlContent,
      '// __SKILL_MD_START__',
      '// __SKILL_MD_END__',
      'SKILL_MD'
    );
    const expectedIds = Object.keys(manifest.skillFiles).sort();
    const actualIds = Object.keys(embeddedSkills).sort();
    if (JSON.stringify(expectedIds) !== JSON.stringify(actualIds)) {
      violations.push({
        file: htmlRel,
        line: 1,
        rule: 'skill-md-sync',
        message: `Embedded SKILL_MD keys [${actualIds.join(', ')}] do not match manifest [${expectedIds.join(', ')}]`,
      });
    }
    for (const [skillId, relPath] of Object.entries(manifest.skillFiles)) {
      const canonical = fs.readFileSync(path.resolve(REPO_ROOT, relPath), 'utf8').replace(/\r\n/g, '\n');
      const embedded = (embeddedSkills[skillId] || '').replace(/\r\n/g, '\n');
      if (embedded !== canonical) {
        violations.push({
          file: htmlRel,
          line: 1,
          rule: 'skill-md-sync',
          message: `Embedded SKILL_MD["${skillId}"] in ${htmlRel} drifted from ${relPath}`,
        });
      }
    }
  } catch (err) {
    violations.push({ file: htmlRel, line: 1, rule: 'skill-md-sync', message: err.message });
  }

  try {
    const embeddedPresets = extractMarkedJson(
      htmlContent,
      '// __INITIAL_PRESETS_START__',
      '// __INITIAL_PRESETS_END__',
      'INITIAL_PRESETS'
    );
    const canonicalPresets = JSON.parse(fs.readFileSync(path.resolve(REPO_ROOT, manifest.presetsJson), 'utf8'));
    if (JSON.stringify(embeddedPresets) !== JSON.stringify(canonicalPresets)) {
      violations.push({
        file: htmlRel,
        line: 1,
        rule: 'presets-sync',
        message: `Embedded INITIAL_PRESETS in ${htmlRel} drifted from ${manifest.presetsJson}`,
      });
    }
  } catch (err) {
    violations.push({ file: htmlRel, line: 1, rule: 'presets-sync', message: err.message });
  }

  // 4. Scan user-facing skill files for unsolicited adaptation signatures
  const filesToScan = [
    manifest.configureHtml,
    manifest.presetsJson,
    ...Object.values(manifest.skillFiles),
  ];
  for (const relPath of filesToScan) {
    scanUnsolicitedSignatures(relPath, violations);
  }

  const totalBlocks =
    manifest.standaloneSkillBlocks.length +
    Object.values(manifest.configureBlocks).reduce((n, m) => n + Object.keys(m).length, 0);

  if (violations.length === 0) {
    console.log(
      `Source fidelity audit PASSED (${totalBlocks} verbatim source block(s) verified, ${Object.keys(manifest.skillFiles).length} skill(s) synced, 0 unsolicited adaptations).`
    );
    process.exit(0);
  }

  console.error(`Source fidelity audit FAILED: found ${violations.length} violation(s):\n`);
  for (const v of violations) {
    if (IS_GITHUB_ACTIONS) {
      console.log(`::error file=${v.file},line=${v.line},title=Source Fidelity (${v.rule})::${v.message}`);
    }
    console.error(`  ${v.file}:${v.line}  [${v.rule}]  ${v.message}`);
  }
  process.exit(1);
}

// Run when executed directly
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  main();
}
