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
