# ADR 013: Extract `HQ NPC Genesis / Creation` into a Portable Agent Skill (`SKILL.md`)

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
`🧬 HQ NPC Genesis 🆕` (`5.8 COMPLETE`) / `🧬 HQ NPC Creation 🆕` (`6 Micro+`) is an on-demand character-generation workflow featuring a high-value anti-cliché naming heuristic ("generate 5 setting-appropriate names and select the 5th" + banned cliché names) plus structured cultural/voice/visual identity generation.

## Decision
Extract **`HQ NPC Genesis`** into a standalone, portable **Agent Skill (`hq-npc-genesis/SKILL.md`)** rather than embedding it permanently in every `systemRole`, and expose it as a **proactive skill-routing toggle** inside `configure.html` and `presets.json` (per ADR 006).

## Consequences
- **Positive:** Keeps base `systemRole` lean while making high-quality, non-cliché NPC creation reusable across any LobeHub Agent (and across future `silly-assistant` harnesses that support `SKILL.md`).
- **Trade-offs:** Full Skill execution requires LobeHub Agent Mode with the Skill attached.
