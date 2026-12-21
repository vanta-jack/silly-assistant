# ADR 005: Compile Core Prose Engine Knobs Inside `/configure`

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
We evaluated whether Freaky Frankenstein's prose engine (`Story Mode` vs. `Cinematic Realism`, `POV`, `NPC Voice + Dialogue`, `Anti-Parrot` vs. `Embellish`, `Output Length`, `Combat`, `Anti-Omniscient`) should live as a separate non-exclusive `SKILL.md` or be compiled inside `/configure` (`presets.json`).

## Decision
Keep the core **Prose Engine knobs inside `/configure` (`presets.json`)**, controlled via a quick **Output Mode / State selector** right next to the Preset dropdown (`Assistant [Default]`, `Dual [Assistant + Prose]`, `Prose`) plus expandable prose toggles under `Customize`, rather than splitting prose into a separate `SKILL.md`.

## Consequences
- **Positive:**
  - Works in **both LobeHub Chat Mode and Agent Mode** (Chat Mode disables Skills/tools).
  - Avoids split-brain between tightly coupled FF blocks (`Realism`/`Freaky`, `CoT`, `Story`/`Cinematic`, `POV`, `Dialogue Voice`).
  - Keeps the starter preset list clean without multiplying `Prose [...]` entries, while users can still persist dedicated Prose presets in `presets.json`.
- **Trade-offs:** Changing Prose knobs requires recompiling/swapping `systemRole` via `/configure` (or using a lightweight mode switch) rather than flipping a Skill toggle in Agent settings.
