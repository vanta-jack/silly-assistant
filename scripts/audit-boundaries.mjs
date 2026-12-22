#!/usr/bin/env node
/**
 * Layer 1 deterministic boundary audit for User-Facing Surfaces.
 *
 * Scans user-facing files (*.html, SKILL.md, presets.json, README.md) for
 * leaked internal process artifacts (ADRs, Linear tickets, internal paths,
 * SillyTavern pruning/migration jargon) and validates presets.json against a
 * strict user-facing schema (additionalProperties: false).
 *
 * Zero external dependencies — requires Node.js 20+.
 */

import fs from 'node:fs';
import path from 'node:path';

const REPO_ROOT = process.cwd();
const IS_GITHUB_ACTIONS = process.env.GITHUB_ACTIONS === 'true';

const IGNORED_DIRS = new Set([
  '.agents',
  '.git',
  '.github',
  'node_modules',
  'scripts',
  'workspace',
]);

const INTERNAL_PATH_SEGMENTS = [
  /(?:^|\/)docs\/adrs(?:\/|$)/i,
  /(?:^|\/)docs\/references(?:\/|$)/i,
  /(?:^|\/)workspace(?:\/|$)/i,
  /(?:^|\/)\.agents(?:\/|$)/i,
  /(?:^|\/)\.github(?:\/|$)/i,
  /(?:^|\/)scripts(?:\/|$)/i,
];

function isInternalPath(relPath) {
  const normalized = relPath.split(path.sep).join('/');
  if (normalized === 'AGENTS.md') return true;
  return INTERNAL_PATH_SEGMENTS.some((re) => re.test(normalized));
}

function isUserFacingFile(relPath) {
  if (isInternalPath(relPath)) return false;
  const normalized = relPath.split(path.sep).join('/');
  const base = path.basename(normalized);
  if (base.toLowerCase().endsWith('.html')) return true;
  if (base === 'SKILL.md') return true;
  if (base === 'presets.json') return true;
  if (normalized === 'README.md') return true;
  return false;
}

function walkRepo(dir, results = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      walkRepo(path.join(dir, entry.name), results);
    } else if (entry.isFile()) {
      const fullPath = path.join(dir, entry.name);
      const relPath = path.relative(REPO_ROOT, fullPath).split(path.sep).join('/');
      if (isUserFacingFile(relPath)) {
        results.push(relPath);
      }
    }
  }
  return results;
}

/**
 * Rules applied to ALL user-facing surfaces (including root README.md).
 */
const UNIVERSAL_RULES = [
  {
    id: 'adr-reference',
    pattern: /\bADRs?\s*#?\d{1,3}(?:\s*[-–—]\s*\d{1,3})?\b/gi,
    message: 'Internal ADR reference leaked into user-facing file',
  },
  {
    id: 'adr-path',
    pattern: /\bdocs\/adrs\b/gi,
    message: 'Internal ADR directory path leaked into user-facing file',
  },
  {
    id: 'linear-ticket',
    pattern: /\b(?:P-)?VAN-\d+\b/g,
    message: 'Internal Linear issue/project ID leaked into user-facing file',
  },
  {
    id: 'governance-file',
    pattern: /\bAGENTS\.md\b/g,
    message: 'Internal governance file (AGENTS.md) referenced in user-facing file',
  },
  {
    id: 'internal-workspace-path',
    pattern: /(?:^|[\s"'`(])(?:docs\/references\/|workspace\/)/gi,
    message: 'Internal references/workspace path leaked into user-facing file',
  },
  {
    id: 'local-file-uri',
    pattern: /\bfile:\/\/\S+/gi,
    message: 'Local file:// URI leaked into user-facing file',
  },
  {
    id: 'internal-pruning-history',
    pattern:
      /\b(?:megaprun\w*|intentionally\s+dropped|dropped\s+ST[- ]only|ST\s+assistant-role\s+slot|Gemini\s+Money\s+Shot|sourceCaseStudy|adrRefs?|prunedFrom)\b/gi,
    message: 'Internal pruning/migration metadata leaked into user-facing file',
  },
];

/**
 * Additional rules applied to end-user deliverables (*.html, SKILL.md, presets.json),
 * excluding the repository overview root README.md.
 */
const DELIVERABLE_ONLY_RULES = [
  {
    id: 'case-study-id',
    pattern: /\bff-5\.8\b/gi,
    message: 'Internal case-study directory/ID (ff-5.8) leaked into deliverable',
  },
  {
    id: 'source-platform-leak',
    pattern:
      /\b(?:SillyTavern|ST-only|ST\s+Prompt\s+Manager|depth-0\s+injection\w*|Pop\s+in\s+Graphics)\b/gi,
    message: 'Source-platform migration/pruning jargon leaked into deliverable',
  },
  {
    id: 'st-macro-leak',
    pattern: /\{\{(?:setvar|getvar|roll)::/gi,
    message: 'Raw SillyTavern runtime macro leaked into deliverable',
  },
];

const ALLOWED_PRESETS_TOP_KEYS = new Set(['schemaVersion', 'presets']);
const ALLOWED_PRESET_ITEM_KEYS = new Set([
  'id',
  'name',
  'family',
  'description',
  'badge',
  'knobs',
  'skills',
]);
const ALLOWED_FAMILIES = new Set(['micro', 'complete', 'custom']);

function validatePresetsJson(relPath, content, violations) {
  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch (err) {
    violations.push({
      file: relPath,
      line: 1,
      rule: 'presets-json-parse',
      message: `Invalid JSON in presets.json: ${err.message}`,
    });
    return;
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    violations.push({
      file: relPath,
      line: 1,
      rule: 'presets-json-schema',
      message: 'presets.json root must be a JSON object',
    });
    return;
  }

  for (const key of Object.keys(parsed)) {
    if (!ALLOWED_PRESETS_TOP_KEYS.has(key)) {
      violations.push({
        file: relPath,
        line: findKeyLine(content, key),
        rule: 'presets-json-extra-key',
        message: `Disallowed top-level key "${key}" in presets.json (allowed: ${[...ALLOWED_PRESETS_TOP_KEYS].join(', ')})`,
      });
    }
  }

  if (!Array.isArray(parsed.presets)) {
    violations.push({
      file: relPath,
      line: 1,
      rule: 'presets-json-schema',
      message: 'presets.json must contain a "presets" array',
    });
    return;
  }

  parsed.presets.forEach((preset, idx) => {
    if (typeof preset !== 'object' || preset === null || Array.isArray(preset)) {
      violations.push({
        file: relPath,
        line: 1,
        rule: 'presets-json-schema',
        message: `presets[${idx}] must be an object`,
      });
      return;
    }

    for (const key of Object.keys(preset)) {
      if (!ALLOWED_PRESET_ITEM_KEYS.has(key)) {
        violations.push({
          file: relPath,
          line: findKeyLine(content, key),
          rule: 'presets-json-extra-key',
          message: `Disallowed key "${key}" in presets[${idx}] (allowed: ${[...ALLOWED_PRESET_ITEM_KEYS].join(', ')})`,
        });
      }
    }

    if (typeof preset.id !== 'string' || !preset.id.trim()) {
      violations.push({
        file: relPath,
        line: 1,
        rule: 'presets-json-schema',
        message: `presets[${idx}] is missing a non-empty string "id"`,
      });
    }

    if (typeof preset.name !== 'string' || !preset.name.trim()) {
      violations.push({
        file: relPath,
        line: 1,
        rule: 'presets-json-schema',
        message: `presets[${idx}] is missing a non-empty string "name"`,
      });
    }

    if (preset.family !== undefined && !ALLOWED_FAMILIES.has(preset.family)) {
      violations.push({
        file: relPath,
        line: findKeyLine(content, 'family'),
        rule: 'presets-json-schema',
        message: `presets[${idx}].family "${preset.family}" must be one of: ${[...ALLOWED_FAMILIES].join(', ')}`,
      });
    }
  });
}

function findKeyLine(content, key) {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`"${escaped}"\\s*:`);
  const lines = content.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (re.test(lines[i])) return i + 1;
  }
  return 1;
}

function scanFile(relPath) {
  const fullPath = path.resolve(REPO_ROOT, relPath);
  if (!fs.existsSync(fullPath)) return [];

  const content = fs.readFileSync(fullPath, 'utf8');
  const lines = content.split(/\r?\n/);
  const isRootReadme = relPath === 'README.md';
  const rules = isRootReadme
    ? UNIVERSAL_RULES
    : [...UNIVERSAL_RULES, ...DELIVERABLE_ONLY_RULES];

  const violations = [];

  for (let i = 0; i < lines.length; i++) {
    const lineText = lines[i];
    for (const rule of rules) {
      rule.pattern.lastIndex = 0;
      let match;
      while ((match = rule.pattern.exec(lineText)) !== null) {
        violations.push({
          file: relPath,
          line: i + 1,
          rule: rule.id,
          match: match[0].trim(),
          message: `${rule.message}: "${match[0].trim()}"`,
        });
      }
    }
  }

  if (path.basename(relPath) === 'presets.json') {
    validatePresetsJson(relPath, content, violations);
  }

  return violations;
}

function main() {
  const cliArgs = process.argv.slice(2);
  const targets =
    cliArgs.length > 0
      ? cliArgs
          .map((arg) => path.relative(REPO_ROOT, path.resolve(REPO_ROOT, arg)).split(path.sep).join('/'))
          .filter((rel) => isUserFacingFile(rel))
      : walkRepo(REPO_ROOT);

  if (targets.length === 0) {
    console.log('Boundary audit: no user-facing files found to scan.');
    process.exit(0);
  }

  const allViolations = [];
  for (const relPath of targets) {
    allViolations.push(...scanFile(relPath));
  }

  if (allViolations.length === 0) {
    console.log(`Boundary audit PASSED (${targets.length} user-facing file(s) scanned, 0 violations).`);
    process.exit(0);
  }

  console.error(
    `Boundary audit FAILED: found ${allViolations.length} violation(s) across ${targets.length} user-facing file(s):\n`
  );

  for (const v of allViolations) {
    if (IS_GITHUB_ACTIONS) {
      console.log(`::error file=${v.file},line=${v.line},title=Boundary Audit (${v.rule})::${v.message}`);
    }
    console.error(`  ${v.file}:${v.line}  [${v.rule}]  ${v.message}`);
  }

  process.exit(1);
}

main();
