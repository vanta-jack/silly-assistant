# ADR 006: Proactive Skill-Routing Toggles in `configure.html` and `presets.json`

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
On-demand workflows and stateful tools (`hq-npc-genesis`, `continuity-scratchpad`, `psychology-vad-instincts`) are best packaged as separate `SKILL.md` Agent Skills so their full templates and instructions stay out of `systemRole`. However, LobeHub `Auto` Skills are often under-triggered when the base model improvises instead of reaching for the Skill first.

## Decision
Expose standalone Agent Skills as their own **separate toggles** inside `configure.html` and `presets.json`:
- When a Skill toggle is enabled, the compiler injects a compact **Proactive Skill Routing** directive (~20–30 tokens per skill: trigger condition → invoke `<skill-name>` first before responding) into the compiled `systemRole`.
- Include a 1-line **graceful-fallback guard** so the agent proceeds cleanly without mentioning missing tools if run in LobeHub Chat Mode (where tools/skills are off).
- Surface a **"Required LobeHub Skills" checklist** in `configure.html` reminding the user which `SKILL.md` packages to attach in LobeHub Agent settings.
- Keep full Skill instructions exclusively inside each `SKILL.md` (single source of truth; no body duplication in `systemRole`).

## Consequences
- **Positive:** Unifies all inline prompt knobs and Agent Skill activations in one UI (`configure.html`) and one state file (`presets.json`), dramatically improving proactive skill invocation at minimal token cost.
- **Trade-offs:** Users must still attach the corresponding `SKILL.md` package in LobeHub (since `systemRole` text alone does not install Skills or grant tool permissions).
