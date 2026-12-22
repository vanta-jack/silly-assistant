# ADR 004: `/configure` Agent Skill as a Compile-Time System Prompt Builder

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
LobeHub does not provide a SillyTavern-style 60-toggle Prompt Manager or runtime `{{setvar}}`/`{{getvar}}` macro assembly. Packing all mutually exclusive knobs into a single static `systemRole` wastes tokens and causes instruction conflicts, while shipping only 2 fixed bots limits customization.

## Decision
Implement a **`/configure` Agent Skill** composed of three files:
1. `SKILL.md` — workflow instructions for opening/rendering the configurator, persisting preset updates, and updating or creating LobeHub Agent `systemRole` configs.
2. `configure.html` — a self-contained interactive system prompt builder UI.
3. `presets.json` — a declarative, user-expandable JSON file storing toggle states for built-in and custom presets.

Initial built-in presets include:
- `Micro Assistant [Minimal]`
- `Micro Assistant [Slow Burn]`
- `Micro Assistant [Freaky]`
- `Complete Assistant [Slow Burn]`
- `Complete Assistant [Freaky]`
- `Customize`

Users can maintain as many LobeHub bots as needed, swap `systemRole` on existing bots, and save new presets into `presets.json` so they load alongside the built-in presets on subsequent runs.

## Consequences
- **Positive:** Zero runtime token bloat from disabled knobs; clean compile-time replacement for SillyTavern's Prompt Manager; provides a reusable reference pattern for `silly-assistant` across harnesses.
- **Trade-offs:** LobeHub's Artifacts sandbox cannot write local files directly, so `SKILL.md` + clipboard/JSON export or LobeHub CLI (`lh`) bridges persistence and Agent updates (to be verified in the LobeHub desktop handoff ticket).
