# ADR 021: Top-Level `skills/ff5.8-*/` Skill Package Layout and `assets/` Convention

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
LobeHub and other Agent Skills-compatible harnesses import skills by directory URL or `.zip` package where the folder name matches the YAML frontmatter `name:` in `SKILL.md` and companion files live cleanly under standard subdirectories (`assets/`, `references/`, `scripts/`). Keeping distributable skills nested inside internal case-study documentation (`ff-5.8/`) mixes user-facing deliverables with internal ADRs and inventories.

## Decision
Standardize distributable user-facing Agent Skills under top-level **`skills/ff5.8-*/`**:
- `skills/ff5.8-configure/SKILL.md` with companion assets under `skills/ff5.8-configure/assets/` (`assets/configure.html` and `assets/presets.json`).
- `skills/ff5.8-hq-npc-genesis/SKILL.md`
- `skills/ff5.8-psychology-vad-instincts/SKILL.md`

Each skill directory name MUST match its YAML frontmatter `name:` identifier 1:1 and match the skill name cited inside `<proactive_skill_routing>`.

## Consequences
- **Positive:** Clean physical separation between User-Facing Skill packages (`skills/`) and Internal case-study audit docs (`ff-5.8/`); direct compatibility with LobeHub GitHub/ZIP import and cross-harness skill loaders.
- **Trade-offs:** Future case studies should follow a matching top-level prefix convention (e.g., `skills/<preset-prefix>-<skill>/`).
