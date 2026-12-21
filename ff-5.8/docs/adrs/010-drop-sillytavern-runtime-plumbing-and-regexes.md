# ADR 010: Drop SillyTavern Runtime Plumbing, Macros, and All 36 Regex Scripts

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
Official LobeHub documentation confirms LobeHub has no SillyTavern Prompt Manager marker slots, no runtime `{{setvar}}`/`{{getvar}}`/`{{roll}}` macro engine, and no client-side regex post-processing or `promptOnly` history-stripping pipeline. Furthermore, `6 Micro+` ships 36 regex scripts identical to `5.8 COMPLETE`, 23 of which are already orphaned.

## Decision
Mark the following SillyTavern-specific plumbing as **`Dropped`** (mapped to native LobeHub equivalents where applicable):
- All **9 top-level ST utility prompts** (`impersonation_prompt`, `new_chat_prompt`, `new_group_chat_prompt`, `new_example_chat_prompt`, `continue_nudge_prompt`, `scenario_format`, `personality_format`, `group_nudge_prompt`, `wi_format`) → replaced by LobeHub Topics, Message Actions, `openingMessage`/`openingQuestions`, and Agent Groups.
- All **8 ST context markers** (`worldInfoBefore/After`, `personaDescription`, `charDescription`, `charPersonality`, `scenario`, `dialogueExamples`, `chatHistory`) → mapped to LobeHub **Memory**, **Resource Library**, **Agent Documents**, `systemRole`, and native Topic history.
- All UI section dividers and unordered ST boilerplate (`enhanceDefinitions`, `nsfw`).
- All runtime ST macros (`{{setvar}}`, `{{getvar}}`, `{{roll::1d20}}`, `{{//comment}}`, `{{trim}}`) → replaced by compile-time assembly in `/configure`.
- All **36 bundled regex scripts (`R00`–`R35`)** → thought hiding/deleting replaced by LobeHub native **Chain of Thought** streaming; context-saving replaced by out-of-band **Agent Documents** and `chatConfig.enableCompressThreshold`.

## Consequences
- **Positive:** Produces clean, portable prompts free of broken ST syntax or unbounded chat-history HTML bloat.
- **Trade-offs:** Models that emit raw `<think>` tags rather than structured reasoning SSE streams need live rendering verification in LobeHub.
