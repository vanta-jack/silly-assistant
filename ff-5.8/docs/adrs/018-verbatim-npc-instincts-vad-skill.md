# ADR 018: Verbatim Extraction of `NPC Instincts + VAD Emotions` Skill

- **Status:** Accepted
- **Supersedes:** [ADR 015](./015-adapt-npc-instincts-and-vad-lens.md)
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
ADR 015 authorized adapting `5.8 COMPLETE`'s `🎭NPC Instincts + VAD Emotions🎥🎬` (`019f62e8-892f-7016-a021-aa24f58271d6`) into a dual-mode skill with an explicit Assistant/Brainstorming human-factors & stakeholder critique framework. That critique layer does not exist in the source preset and violates the verbatim-first, additive-only principle (ADR 016).

## Decision
Extract `🎭NPC Instincts + VAD Emotions🎥🎬` into **`skills/ff5.8-psychology-vad-instincts/SKILL.md`** by copying `<npc_instincts>` and `<vad_emotion>` **verbatim** from `Freaky Frankenstein 5.8 COMPLETE.json` (stripping only `{{//...}}` and `{{trim}}`), wrapped solely in minimal Agent Skills YAML frontmatter (`name: ff5.8-psychology-vad-instincts` and a concise trigger `description`). Remove all fabricated Assistant/Brainstorming/stakeholder critique sections.

## Consequences
- **Positive:** Preserves 100% of `5.8 COMPLETE`'s original 9 instincts and VAD behavioral rules without silent softening or unrequested inventions, while keeping the skill optional via proactive routing in `/configure`.
- **Trade-offs:** Any assistant-oriented application of the skill is governed solely by the active `<assistant_mode>` block when enabled, not by skill-local brainstorming rubrics.
