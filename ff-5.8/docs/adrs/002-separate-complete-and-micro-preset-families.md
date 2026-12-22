# ADR 002: Strictly Separate Complete and Micro Preset Families

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
Inspection of `Freaky Frankenstein 5.8 COMPLETE.json` (~10.3k sent tokens) and `Freaky Frankenstein 6 Micro+.json` (~3.0k sent tokens) proved they are distinct generational branches with different authoring styles (prose vs. FrankenWIRE/Telewire), different CoT suites, and 7 default flips. `5.8 COMPLETE` also contained an older embedded `Micro Chain of Thought`.

## Decision
Maintain **`Complete`** (`5.8 COMPLETE`) and **`Micro`** (`6 Micro+`) as **strictly separate, non-overlapping preset families**:
- `Complete` retains Complete's richer modules (`Voice 2.0`, `MAX`/`BOLT`/`Opus BOLT` CoT, Gemini NSFW options, continuity & psychology adaptations) and **drops `5.8 COMPLETE`'s embedded `Micro CoT`** so Complete does not contain Micro inside it.
- `Micro` remains a standalone, lean FrankenWIRE/Telewire family with strictly Micro's own features (`FAST` and `Slow/Smart` CoT, compact prompt blocks).

## Consequences
- **Positive:** Eliminates redundant/confusing overlap between families and preserves Micro's lightweight token budget as a first-class option.
- **Trade-offs:** Shared fixes (such as mode-scoping CoT closing mandates or Realism-by-default alignment) must be maintained cleanly across both family registries.
