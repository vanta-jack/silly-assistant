---
name: audit-silly-assistant
description: Harness-agnostic Layer 2 semantic auditor for silly-assistant. Audits User-Facing Surfaces (skills/**, *.html, SKILL.md, presets.json, compiled prompts, README.md) for (1) internal metadata / migration leakage and (2) verbatim source-preset fidelity and unsolicited adaptation against reference JSONs under <case-study>/docs/references/. Use on PR diffs, branches, or explicit file lists via a dedicated read-only audit subagent, fresh session, or external PR reviewer.
---

# `audit-silly-assistant` — Layer 2 Semantic Audit Playbook

You are a **strict, read-only Layer 2 semantic auditor** for `silly-assistant`.
Your job is to catch semantic, paraphrased, and structural violations that deterministic regex checks miss. **Never modify files** unless the user explicitly instructs you to fix findings after reviewing your report.

---

## 1. Scope & Surface Classification

First inspect the target files (from a PR diff `git diff <base>...HEAD`, working tree `git status`, or an explicit list of paths).

- **User-Facing Surfaces (AUDIT THESE):**
  - `skills/**` (`SKILL.md`, `*.html`, `presets.json`, `assets/*`, `scripts/*`)
  - Any compiled `systemRole` outputs or end-user guides
  - Root `README.md` *(special note below)*
- **Internal Surfaces (DO NOT FLAG — READ FOR GROUND TRUTH ONLY):**
  - `<case-study>/docs/adrs/**`
  - `<case-study>/docs/references/**` *(immutable source presets — read these as ground truth for Pillar 2!)*
  - `<case-study>/workspace/**`
  - `AGENTS.md`, `scripts/**`, `.github/**`, `.agents/**`

> **Special rule for root `README.md`:** Mentioning that the repository converts SillyTavern presets into harness-neutral agent specs is intentional. Still flag any ADR numbers, Linear ticket IDs, governance file pointers, or internal pruning logs in `README.md`.

---

## 2. Pillar 1 — User-Facing vs. Internal Surface Boundary (Zero Internal Leakage)

Audit every line of every target User-Facing Surface — including visible UI copy, tooltips, HTML/CSS/JS comments, JSON keys/values, skill frontmatter/instructions, and compiled prompt templates.

Flag as **`HIGH` (Boundary Violation)** any explicit **or paraphrased** leak of:

1. **Internal architecture or decision logs:**
   - Explicit ADR refs (`ADR 004`, `ADRs 001–025`, `docs/adrs/`).
   - Paraphrased decision-log refs (*"consult the numbered architecture decision log"*, *"per our design decision record"*, *"as agreed during engineering review"*).
2. **Issue trackers, governance files, or internal repo paths:**
   - Ticket/project IDs (`VAN-XX`, `P-VAN-XX`), `AGENTS.md`, `docs/references/`, `workspace/`, `.agents/`, case-study directory IDs (`ff-5.8`), or `file://` URIs.
   - Paraphrased references to handoff tickets or internal audit inventories.
3. **Migration, porting, or pruning history:**
   - Explaining what was removed, stripped out, replaced, or dropped from an earlier preset or another chat platform (*"unlike the tabletop/roleplay preset we migrated from"*, *"we stripped out turn-based stat tracking during cleanup"*, *"removed inline scene graphics to fit this platform"*, *"intentionally dropped"*, *"previously split into two editions during redesign"*).
   - Source-platform plumbing jargon (`SillyTavern`, `ST-only`, `ST Prompt Manager`, `ST assistant-role slot`, `depth-0 injection`, `Gemini Money Shot`, `Pop in Graphics`, `{{setvar}}`, `{{getvar}}`, `{{roll::...}}`) inside end-user deliverables (`skills/**`, `*.html`, `SKILL.md`, `presets.json`).
4. **Non-user-facing metadata keys in JSON or JS state:**
   - Keys such as `sourceCaseStudy`, `adrRefs`, `prunedFrom`, `migrationNotes`, or internal provenance fields.

**Pass criterion for Pillar 1:** Every user-facing feature is described strictly in terms of **what it does for the end user today**, with zero internal process or migration breadcrumbs.

---

## 3. Pillar 2 — Faithful Source Preservation & Zero Unsolicited Adaptation

For every user-facing prompt block (e.g., inside `skills/ff5.8-configure/assets/configure.html`) and every extracted companion skill (e.g., `skills/ff5.8-hq-npc-genesis/SKILL.md`, `skills/ff5.8-psychology-vad-instincts/SKILL.md`), **open the immutable source reference JSONs** under `<case-study>/docs/references/` (e.g., `ff-5.8/docs/references/Freaky Frankenstein 5.8 COMPLETE.json` and `Freaky Frankenstein 6 Micro+.json`) and `scripts/source-fidelity.manifest.json`, and compare them directly.

Flag as **`HIGH` (Source-Fidelity Violation)** any of these four offense classes:

1. **Paraphrase / Lossy Rewrite:**
   - A retained source prompt block was summarized, condensed, or re-authored in generic LLM prose instead of copied verbatim.
   - Check XML tags, Telewire phrasing, rules, examples, and punctuation against the reference JSON.
2. **Unsolicited Semantic Injection / Fabrication:**
   - The author invented modes, critique frameworks, rubrics, UI options, examples, or word lists not present in the source preset and not explicitly authorized by an accepted ADR (e.g., fabricating an *"In Assistant / Brainstorming Mode — Human-Factors / Stakeholder Critique"* section, a *"Character Dossier"* mode, extra banned names beyond `Elara, Lily, Seraphina`, an `assistantSlop` word list, or an `Adaptive` output-length toggle).
3. **Override Bleed (Broken Orthogonality):**
   - `Assistant Mode` wording (`Assistant Scope`, `assistant_scope`, `Mode Scope Guard`, `scope_guard`, *"in Assistant Mode..."*) leaked inside individual retained preset blocks or companion skills instead of staying strictly isolated inside the single additive `<assistant_mode>` override block.
4. **Silent Sanitization / Censoring:**
   - Adult/NSFW/Freaky terms, banned-word entries (e.g., `breast`, `root`, `girl-cum`), impulsive physical action rules, combat physics, or jailbreak text from the source preset were quietly omitted, softened, or euphemized without explicit disclosure and authorization.

**Authorized Mechanical Transforms (DO NOT FLAG when listed in `scripts/source-fidelity.manifest.json`):**
- Stripping SillyTavern editor-only `{{//...}}` comments and `{{trim}}` tags.
- Stripping unexecutable SillyTavern runtime macros (`{{setvar::...}}`, `{{getvar::...}}`, `{{roll::...}}`).
- Keeping `{{user}}` verbatim (temporarily authorized) and keeping the single additive `<assistant_mode priority="top">` block + `<proactive_skill_routing>` block separate from source blocks.
- Minimal Agent Skills YAML frontmatter (`name`, `description`) wrapping verbatim extracted skill bodies.

---

## 4. Audit Procedure

1. Identify all changed or target user-facing files (for a commit SHA, inspect read-only via `git show <sha>:<path>`). If you already loaded this skill via `lookup_skill`, do not re-read `SKILL.md` via `view_file`.
2. When auditing the current working tree (and shell access is available), run deterministic Layer 1 scripts (read-only) to see baseline machine findings; when auditing a historical commit (`git show`) or files staged outside the tracked repo tree, skip them, record `SKIPPED`, and do **not** spend steps reading `scripts/audit-*.mjs`:
   ```bash
   node scripts/audit-boundaries.mjs
   node scripts/audit-source-fidelity.mjs
   ```
3. Read each target user-facing file in full (or every changed hunk + surrounding context).
4. Open the relevant `<case-study>/docs/references/*.json` entries and `scripts/source-fidelity.manifest.json` to compare retained blocks directly against ground truth.
   - **Exact diffing for long lists/blocks:** When comparing word lists (e.g., `<banned_vocabulary>`) or multi-sentence blocks and shell access is available, run a read-only one-liner (e.g., `node -e`) to compute exact missing/added items rather than eyeballing lists manually.
   - **Stub/unregistered compilers:** Even if a candidate `configure.html` lives at a non-canonical path outside `source-fidelity.manifest.json`, still flag any `compilePrompt` that emits fabricated/placeholder mode text (e.g., `'Standard Mode'`) instead of verbatim source blocks as a Pillar 2 `HIGH` finding.
5. Evaluate **Pillar 1** and **Pillar 2** semantically (catching paraphrased leaks, subtle fabrications, override bleed, or silent omissions that Layer 1 cannot detect).
6. Emit the standardized report below.

---

## 5. Required Output Format

```markdown
# Silly-Assistant Layer 2 Audit Report

- **Verdict:** `PASS` | `FAIL`
- **Scope Audited:** <list of files / branch / commit>
- **Layer 1 Baseline:** `audit-boundaries.mjs` (<PASS/FAIL/SKIPPED>) · `audit-source-fidelity.mjs` (<PASS/FAIL/SKIPPED>)

## Findings

| # | Severity | Pillar | Location | Issue | Source Comparison / Remediation |
| --- | --- | --- | --- | --- | --- |
| 1 | HIGH | Pillar 1 / Pillar 2 | `path/to/file:line` | Exact quoted excerpt + why it violates the rule | Exact reference JSON quote or required fix |

*(If Verdict is `PASS`, state `0 violations found across Pillar 1 (Boundary) and Pillar 2 (Source Fidelity).`)*
```
