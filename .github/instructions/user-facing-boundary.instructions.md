---
applyTo: "**/*.html,**/SKILL.md,**/presets.json,README.md"
---

# User-Facing Surface Boundary & Source Fidelity Audit

Canonical rubric: `.agents/skills/audit-silly-assistant/SKILL.md`.
You are reviewing a **User-Facing Surface** (`skills/**`, `*.html`, `SKILL.md`, `presets.json`, or `README.md`).

## Pillar 1 — Flag Any Internal Metadata Leakage (High Priority)

Flag any line — visible UI copy, tooltips, HTML/CSS/JS comments, JSON keys/values, skill instructions, or compiled prompt templates — that leaks (explicitly or paraphrased):
1. Internal architecture or decision logs (`ADR 004`, `docs/adrs/`, *"numbered architecture decision log"*, *"per our design decision record"*).
2. Issue trackers, governance files, or internal repo paths (`VAN-XX`, `P-VAN-XX`, `AGENTS.md`, `docs/references/`, `workspace/`, `.agents/`, `ff-5.8`, `file://`).
3. Migration, porting, or pruning history (*"unlike the tabletop preset we migrated from"*, *"stripped out during cleanup"*, *"intentionally dropped"*, `SillyTavern`, `ST-only`, `Gemini Money Shot`, `Pop in Graphics`, `{{setvar}}`, `{{getvar}}`, `{{roll::...}}`).
4. Non-user-facing metadata keys in JSON/JS (`sourceCaseStudy`, `adrRefs`, `prunedFrom`, `migrationNotes`).

## Pillar 2 — Flag Any Paraphrase, Silent Sanitization, or Unsolicited Adaptation (High Priority)

1. Retained preset blocks and extracted companion skills must match `<case-study>/docs/references/*.json` verbatim (allowing only authorized mechanical stripping of `{{//...}}`, `{{trim}}`, and unexecutable `{{setvar}}`/`{{getvar}}`/`{{roll}}` macros; `{{user}}` is intentionally kept verbatim).
2. Flag any paraphrased/summarized source blocks, silently dropped terms (e.g., omitted banned words or softened adult/behavioral wording), or unsolicited fabricated sections (*"In Assistant / Brainstorming Mode"*, stakeholder/UX critiques, invented banned names, `assistantSlop`, `Adaptive` length).
3. `Assistant Mode` must remain strictly isolated inside the single additive `<assistant_mode>` block—never spliced into individual preset toggles or companion skills.

## What to Ignore

- Do **not** flag internal surfaces (`docs/adrs/`, `docs/references/`, `workspace/`, `AGENTS.md`, `scripts/`, `.github/`, `.agents/`).
- In the root `README.md` only, stating that this project converts SillyTavern presets into harness-neutral agent specs is intentional (still flag ADR numbers, ticket IDs, or pruning logs).
