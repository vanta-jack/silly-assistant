# ADR 003: Top-Precedence Assistant Mode Override (Default ON)

> [!NOTE]
> **Superseded by [ADR 017](./017-additive-only-assistant-mode-override.md)** (and [ADR 016](./016-verbatim-source-block-preservation.md)). Retained verbatim for historical provenance; inline mode-scoping mutations inside individual source blocks are replaced by a single orthogonal additive `<assistant_mode>` block.

- **Status:** Superseded by ADR 017
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
Rewriting every Freaky Frankenstein rule from scratch risks sanding off the exact prompting craft that prevents sycophancy, therapy-speak, and AI slop. However, leaving unmodified RP directives in place causes models to default into GM/narrative prose.

## Decision
Introduce a top-precedence **`Assistant Mode` knob (Default ON)** that acts as an output-intent override:
- When **ON**, the agent harnesses the underlying Freaky Frankenstein craft (intellectual independence, anti-echo, anti-therapy-speak, anti-slop vocabulary, candid tone) while outputting **assistant-oriented responses** (direct `I`/`you`, structured/conversational answers, zero unsolicited RP narration).
- When **OFF** (or switched to `Prose Mode`), the full underlying prose engine governs output.
- Conflicting GM/prose-only imperatives in the source presets (`Main Prompt` DM/GM role, `Cinematic Realism`'s ban on summaries/meta notes, `Freaky Mode`'s every-scene anatomy mandate, and CoT closing lines `"I am NOT a helpful AI assistant"`) are explicitly **mode-scoped** so they never override `Assistant Mode`.

## Consequences
- **Positive:** Preserves source preset fidelity while guaranteeing assistant-style behavior by default; directly reusable as a harness-neutral pattern in the `silly-assistant` open spec.
- **Trade-offs:** Requires careful precedence testing on target models to confirm high-recency CoT rules respect the mode guard.
