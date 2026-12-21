# Repository Review Guidance for `silly-assistant`

This repository separates **User-Facing Surfaces** (`*.html`, `SKILL.md`, `presets.json`, compiled prompts, `README.md`) from **Internal Surfaces** (`**/docs/adrs/**`, `**/docs/references/**`, `**/workspace/**`, `AGENTS.md`, `scripts/**`, `.github/**`).

- **User-Facing Surfaces:** Strictly flag any explicit or paraphrased leakage of internal ADRs, Linear tickets (`VAN-XX`), governance rules, internal repo paths, or source-preset pruning/migration rationale (including in code comments and JSON keys). User-facing deliverables must only describe what the product does today for end users.
- **Internal Surfaces:** Do **not** flag ADR numbers, Linear IDs, non-destructive `Dropped` inventory rows, or verbatim adult/NSFW/jailbreak/combat documentation under `**/docs/references/**`, `**/docs/adrs/**`, or `**/workspace/**` — preserving those accurately is a repository requirement.
