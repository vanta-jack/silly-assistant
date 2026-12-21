# ADR 009: Drop Pure Roleplay Simulation and RPG Game Mechanics

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
Freaky Frankenstein embeds extensive tabletop-RPG and world-simulation mechanics that consume large token budgets (`~10.3k` tokens in `5.8 COMPLETE`), rely on SillyTavern dice macros, and lock the LLM into running an RP game rather than acting as a dual-purpose assistant and prose writer.

## Decision
Mark the following pure RP-simulation and RPG game mechanics as **`Dropped`** (non-destructively, preserving all inventory rows per `AGENTS.md`):
- **Common:** `⏰ Time and Place 🌅`, and `Main Prompt`'s RP-only clauses (`120° LOS` / `10–20m` audio physics, mortal killable PC, unhinged DM controlling all NPCs).
- **Complete-only:** `🎲RPG Mode⚔️` (`<rpg_choices>` + DCs), `🐉🗡️DnD Simulator 🎲`, `📅 Internal Agenda`, `🗡️Inventory, Feats, Titles 💪`, `🥰 Relationships RPG ❤️ 😡`, `🥶🍆 Lust (Realistic Intimacy) ❤️`, `🌎World Sim 🎲`, `🧠 Internal Thoughts 💭`, and `👾Internal States 💾🎮` (Master raw-HTML aggregator).
- **Micro-only:** `🧠 Internal Thoughts and Position 💭` (standalone RP thought block, which also has malformed HTML missing `</details>`).

## Consequences
- **Positive:** Dramatically reduces prompt complexity and token waste, eliminates d20/`{{roll}}` macro failures, and prevents the model from slipping into tabletop GM loops.
- **Trade-offs:** Users who specifically want full tabletop RPG game-state simulation should continue using SillyTavern rather than this assistant adaptation.
