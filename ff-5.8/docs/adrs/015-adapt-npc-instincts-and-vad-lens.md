# ADR 015: Adapt `NPC Instincts + VAD Emotions` as an Optional Psychology & Brainstorming Lens Skill

> [!NOTE]
> **Superseded by [ADR 018](./018-verbatim-npc-instincts-vad-skill.md)**. Retained verbatim for historical provenance; the fabricated Assistant/Brainstorming human-factors & stakeholder critique layer is removed in favor of strict verbatim source extraction.

- **Status:** Superseded by ADR 018
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
`5.8 COMPLETE`'s `🎭NPC Instincts + VAD Emotions🎥🎬` (9 core human drives + Valence/Arousal/Dominance axes) is one of Complete's strongest differentiators over `6 Micro+` for realistic character depth and human-factors analysis, but its raw RP wording (subconscious impulsive physical actions) does not belong in base Assistant `systemRole`.

## Decision
Keep and adapt **`NPC Instincts + VAD Emotions`** for the **`Complete`** family as an optional, standalone **Agent Skill (`psychology-vad-instincts/SKILL.md`)** wired via a proactive skill-routing toggle in `/configure` (per ADR 006):
- **In Prose Mode:** Drives realistic character subtext, flawed decision-making, emotional pacing, and vocal delivery without naming framework labels in prose.
- **In Assistant / Brainstorming Mode:** Functions as an on-demand **human-factors / audience / stakeholder psychology critique lens** (analyzing how real users, readers, or characters react emotionally under specific drives and VAD states).

## Consequences
- **Positive:** Preserves one of `5.8 COMPLETE`'s flagship psychological engines in a dual-purpose way while keeping zero token overhead during ordinary Q&A.
- **Trade-offs:** Requires LobeHub Agent Mode with the Skill attached to activate automatically.
