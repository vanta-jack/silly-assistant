# ADR 001: Dual-Purpose Scope — Assistance and Prose Writing

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
Freaky Frankenstein (`5.8 COMPLETE` and `6 Micro+`) originated as a SillyTavern storytelling/roleplay preset. Adapting it strictly into a plain Q&A assistant would waste its distinctive prose-craft and voice engineering, while leaving it as a roleplay preset would violate P-VAN-21's requirement that the assistant support conversational brainstorming rather than defaulting to narrative prose.

## Decision
Adapted agents built from Freaky Frankenstein must excel at **both Assistance (brainstorming, idea exploration, critique, general collaboration) and Prose Writing**, leveraging Freaky Frankenstein's prompting craft (anti-sycophancy, anti-slop, vivid cadence, intensity control) across both domains while stripping pure roleplay game-engine mechanics.

## Consequences
- **Positive:** Preserves the core value of Freaky Frankenstein's prompt engineering while satisfying everyday assistant and creative writing workflows.
- **Trade-offs:** Requires explicit mode control (`Assistant Mode` override + prose knobs) so prose directives do not hijack assistant replies when the user wants direct conversation.
