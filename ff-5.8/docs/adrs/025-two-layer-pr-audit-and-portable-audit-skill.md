# ADR 025: Two-Layer Audit Enforcement (Deterministic PR CI + Delegated Portable Layer 2 Audit Skill)

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, VAN-70, P-VAN-21

## Context
Running routine self-audit loops inside a primary development agent's context window wastes primary quota and introduces self-review bias. Meanwhile, testing GitHub Copilot Code Review on sacrificial-lamb PR #2 proved that `Copilot Student` immediately fails with *"insufficient remaining quota"* even on a 79-line PR (tracked in `VAN-70`). Furthermore, boundary leakage and unsolicited source-preset adaptation each require both deterministic checks and semantic judgment.

## Decision
Implement a **two-layer, primary-agent-free enforcement architecture**:
1. **Layer 1 — Deterministic PR CI Gates (GitHub Actions on GitHub Pro):**
   - `.github/workflows/audit-boundaries.yml` → `scripts/audit-boundaries.mjs` (forbidden internal tokens + strict `presets.json` schema).
   - `.github/workflows/audit-source-fidelity.yml` → `scripts/audit-source-fidelity.mjs` + `scripts/source-fidelity.manifest.json` (verbatim source block verification against `<case-study>/docs/references/*.json`, unsolicited-adaptation signature scan, and `configure.html` ↔ `skills/` byte-sync check).
2. **Layer 2 — Harness-Agnostic Semantic Audit Skill + Antigravity Subagent Delegation:**
   - `.agents/skills/audit-silly-assistant/SKILL.md`: Portable, read-only Layer 2 audit skill unifying Pillar 1 (User-Facing Surface Boundary, absorbing `.github/instructions/user-facing-boundary.instructions.md`) and Pillar 2 (Faithful Source Preservation & Zero Unsolicited Adaptation). Runnable by any agent harness, subagent, fresh session, or future external PR reviewer selected in `VAN-70`.
   - `.agents/agents/silly-assistant-auditor.md`: Official Antigravity custom subagent definition (`subagent: true`, `mainAgent: true`, read-only tools, preloading `//.agents/skills/audit-silly-assistant`) so dev agents delegate Layer 2 audits cleanly to an isolated read-only subagent instead of self-auditing in their own context.

## Consequences
- **Positive:** Eliminates primary-agent self-audit loops, removes single-vendor lock-in on GitHub Copilot Code Review, catches both structural/verbatim drift (Layer 1) and subtle paraphrased leaks/fabrications (Layer 2), and works identically across Antigravity and external harnesses.
- **Trade-offs:** Layer 2 automated PR-triggering in GitHub Actions awaits final provider selection in `VAN-70`; until then, Layer 2 runs cleanly on demand via the `silly-assistant-auditor` subagent or any fresh harness.
