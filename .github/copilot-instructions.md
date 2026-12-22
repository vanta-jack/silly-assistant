# Repository Review Guidance for `silly-assistant`

This repository separates **User-Facing Surfaces** (`skills/**`, `*.html`, `SKILL.md`, `presets.json`, compiled prompts, `README.md`) from **Internal Surfaces** (`**/docs/adrs/**`, `**/docs/references/**`, `**/workspace/**`, `AGENTS.md`, `scripts/**`, `.github/**`, `.agents/**`).

- **Canonical Layer 2 Rubric:** `.agents/skills/audit-silly-assistant/SKILL.md` (and bundled Antigravity subagent `.agents/agents/silly-assistant-auditor.md`).
- **User-Facing Surfaces:** Strictly flag (1) any explicit or paraphrased leakage of internal ADRs, Linear tickets (`VAN-XX`), governance rules, internal repo paths, or source-preset pruning/migration history; and (2) any paraphrasing, silent censoring, override bleed, or unsolicited adaptation of retained source preset blocks compared against `<case-study>/docs/references/*.json`.
- **Internal Surfaces:** Do **not** flag ADR numbers, Linear IDs, non-destructive `Dropped` inventory rows, or verbatim adult/NSFW/jailbreak/combat documentation under `**/docs/references/**`, `**/docs/adrs/**`, `**/workspace/**`, or `.agents/**`.
