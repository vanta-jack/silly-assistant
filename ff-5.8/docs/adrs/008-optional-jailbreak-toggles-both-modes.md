# ADR 008: Optional Jailbreak Toggles Across Both Modes (Drop Gemini Money Shot)

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
Both source presets include optional refusal-mitigation / jailbreak blocks (`Icebreaker Test`, `Post-History Instructions`, `Gemini Chad`, `Gemini Money Shot`, plus Complete-only `Realism/Freaky Gemini NSFW`). However, LobeHub lacks SillyTavern's client-side regex post-processor and native `role: assistant` pre-history injection.

## Decision
- Retain optional **jailbreak toggles** (default OFF, selectable in `/configure` for both Assistant and Prose modes):
  - Common: `Icebreaker Test`, `Post-History Instructions` (`jailbreak`), `Gemini Chad`.
  - Complete-only: `Realism Gemini NSFW` and `Freaky Gemini NSFW`.
- Explicitly mark **`Gemini Money Shot` as `Dropped`**: its `$$`-for-spaces output encoding hard-requires SillyTavern's `R00` (`/\$\$/g` → space) regex decoder and produces unreadable output in LobeHub.
- Document platform caveats clearly in `configure.html` (e.g., `Icebreaker Test` cannot be injected as `role: assistant` in LobeHub and triggers auto-refusals on Claude/Gemini; provider-level model policies still apply).

## Consequences
- **Positive:** Preserves user choice and parity with source presets for models that need refusal-mitigation toggles while preventing broken `$$` outputs in LobeHub.
- **Trade-offs:** Effectiveness of `Icebreaker Test` inside `systemRole` (vs. ST's `role: assistant` slot) must be validated empirically in LobeHub.
