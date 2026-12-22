# AGENTS.md — Repository Working Rules for `silly-assistant`

This file defines repository-wide conventions for humans and AI agents contributing to `silly-assistant`.

## 1. Non-Destructive Pruning & Inventory Integrity
- **No silent deletions during pruning:** When pruning features, prompts, toggles, or regex scripts from a preset inventory, **never delete rows or source entries**. Mark pruned items explicitly as `Dropped` (with clear rationale) so the full audit trail from the source preset remains intact.
- **Separate original defaults from review decisions:** Always keep the source preset's original `Default Setting` (`ON` / `OFF` / `Unordered`) strictly separate from the human/project `Review Decision` (`Keep` / `Adapt` / `Optional Toggle` / `Skill` / `Dropped`).
- **Faithful source preservation:** Preserve reference presets verbatim under `<case-study>/docs/references/`. During analysis, document all features — including adult/NSFW modes, jailbreak/policy-bypass toggles, and violence/combat rules — accurately without silently removing, sanitizing, or weakening them. If an agent cannot work with particular content, disclose the limitation explicitly instead of altering material silently.

## 2. Architecture Decision Records (ADRs)
- **Atomic ADRs only:** Record one distinct architectural decision per ADR file (`001-*.md`, `002-*.md`, …). Do **not** lump unrelated decisions into a single ADR.
- **Case-study ADRs** live under `<case-study>/docs/adrs/` (e.g., `ff-5.8/docs/adrs/`).
- **Operational/process rules** (such as this pruning policy) belong in `AGENTS.md`, and **execution/verification handoffs** belong in Linear issues rather than ADRs.

## 3. Architectural Separation (`silly-assistant` Goal)
Always keep three concerns cleanly separated:
1. **Harness-neutral open spec & conversion playbook** (reusable across LobeHub, OpenUI, Hermes, and other harnesses).
2. **Source-preset-specific behavior & decisions** (e.g., Freaky Frankenstein `5.8 COMPLETE` vs. `6 Micro+`).
3. **Target-harness-specific mappings & adapters** (e.g., LobeHub `systemRole`, `SKILL.md`, Agent Documents, Artifacts).

## 4. Git & Provenance Conventions
- Use **Conventional Commits** (`docs(...):`, `feat(...):`, `chore(...):`, `refactor(...):`) with atomic, well-scoped commits.
- Indicate agent provenance in commits (e.g., `Provenance: Antigravity` and `Co-authored-by: ...`) and reference the relevant Linear issue (`Refs: VAN-XX`).
- Work on feature branches and open pull requests rather than pushing directly to `main`.

## 5. User-Facing vs. Internal Surface Boundary (Zero Internal Leakage)
Strictly separate **User-Facing Surfaces** from **Internal Surfaces**:
- **User-Facing Surfaces:** `skills/**` (`*.html`, `SKILL.md`, `presets.json`, `assets/*`), compiled `systemRole` outputs, and user-facing `README.md` / guides.
- **Internal Surfaces:** `<case-study>/docs/adrs/*`, `<case-study>/docs/references/*`, `<case-study>/workspace/*`, `AGENTS.md`, `scripts/*`, `.github/*`, `.agents/*`, and Linear issues.

### Authoring Rules (Non-Negotiable)
- Never leak internal process artifacts into any User-Facing Surface — including visible UI copy, tooltips, HTML/JS/CSS comments, JSON keys or values, skill instructions, or compiled system prompts.
- **Forbidden in User-Facing Surfaces:**
  - ADR numbers or links (`ADR 001`, `ADRs 001–015`, `docs/adrs/`).
  - Issue-tracker IDs (`VAN-XX`, `P-VAN-XX`) or internal governance/workspace references (`AGENTS.md`, `docs/references/`, `workspace/`, `.agents/`, `file://` local paths).
  - Case-study IDs (`ff-5.8`) and source-preset migration/pruning history in end-user deliverables (`*.html`, `SKILL.md`, `presets.json`, compiled prompts) — e.g., mentioning SillyTavern internals, dropped features, pruning rationale, or why a feature was removed/adapted. *(Note: the root `README.md` may describe the repository's high-level purpose of converting SillyTavern presets, but must still omit ADRs, ticket IDs, and internal pruning logs.)*
  - Internal metadata keys in `presets.json` (e.g., `sourceCaseStudy`, `adrRefs`, `prunedFrom`).
- Describe every user-facing feature strictly in terms of **what it does for the end user today**, never how or why it was pruned or migrated during development.

### Enforcement Model (External PR CI + Dedicated Audit Subagent — No Primary Self-Audit Loops)
- Routine boundary and source-fidelity checks MUST **not** be run as self-audit loops inside a primary development agent's own context window (to avoid quota burn and self-review bias):
  1. **Layer 1 (Deterministic CI Gates):** `.github/workflows/audit-boundaries.yml` (`scripts/audit-boundaries.mjs`) and `.github/workflows/audit-source-fidelity.yml` (`scripts/audit-source-fidelity.mjs`) run automatically on Pull Requests.
  2. **Layer 2 (Semantic Audit — Delegated Subagent / Portable Skill):** `.agents/skills/audit-silly-assistant/SKILL.md` defines the canonical harness-agnostic Layer 2 rubric (covering both surface boundaries and source fidelity). In Antigravity, delegate Layer 2 audits to the bundled read-only subagent **`.agents/agents/silly-assistant-auditor.md`** (`silly-assistant-auditor`) rather than self-auditing in the primary dev agent.

## 6. Faithful Source Preservation & Zero Unsolicited Adaptation
- **Verbatim-First Extraction:** Every retained prompt block and extracted skill derived from a reference preset under `<case-study>/docs/references/` MUST copy the original source text verbatim. Paraphrasing, summarizing, re-authoring, or silently censoring/weakening source wording (including banned word lists, adult/NSFW modes, jailbreaks, or behavioral rules) is strictly forbidden.
- **Authorized Mechanical Sanitization Only:** Only explicitly authorized, strictly mechanical harness cleanups (such as stripping SillyTavern editor comments `{{//...}}`, `{{trim}}`, and unexecutable `{{setvar}}`/`{{getvar}}`/`{{roll}}` macros) are permitted, and each transform MUST be recorded in `scripts/source-fidelity.manifest.json`. Leave `{{user}}` verbatim unless explicitly authorized otherwise.
- **Orthogonal Additive Overrides:** New capabilities (such as `Assistant Mode`) MUST be isolated in their own clearly demarcated additive block layered on top of untouched source blocks—never spliced into individual retained toggles or companion skills.
- **Zero Unsolicited Invention:** Never invent unrequested modes, critique frameworks, rubrics, extra banned words, or fabricated examples inside retained preset blocks or skills without explicit user sign-off and an accepted ADR.


