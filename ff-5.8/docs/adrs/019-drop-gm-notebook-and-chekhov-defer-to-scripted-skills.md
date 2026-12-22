# ADR 019: Drop `GM's Notebook` and `Chekhov's Gun` from Core Scope and Defer to Scripted Skills

- **Status:** Accepted
- **Supersedes:** [ADR 014](./014-adapt-gm-notebook-and-chekhov-continuity.md)
- **Date:** 2026-12-21
- **Refs:** VAN-68, VAN-71, P-VAN-21

## Context
ADR 014 attempted to merge `5.8 COMPLETE`'s `📒 GM's Notebook` (`019f67ad-c0b1-7000-aca4-0e2480fa02db`) and `🔫Chekhov's Gun: Secrets / Lies / Plants` (`019f62e8-892f-7025-be65-8859e7730ee0`) into a prompt-only continuity scratchpad skill (`continuity-scratchpad`). Inspection confirmed that `Chekhov's Gun` hard-depends on `{{roll::1d20}}` seeds, numeric threshold/aging/calamity math, and `Time and Place` headers, while adapting both into a generic brainstorming scratchpad violated verbatim source preservation (ADR 016).

## Decision
1. Mark both **`📒 GM's Notebook`** and **`🔫Chekhov's Gun: Secrets / Lies / Plants`** as **`Dropped`** from the core prompt-only `ff5.8` skill set (non-destructively in the feature inventory) and remove `skills/ff5.8-continuity-scratchpad/` and its toggle from `configure.html` / `presets.json`.
2. Defer bringing `GM's Notebook`, `Chekhov's Gun`, and other stateful/mechanical Freaky Frankenstein features back as **optional standalone `ff5.8-*` skills backed by executable `scripts/`** (tracked in Linear issue **`VAN-71`**).

## Consequences
- **Positive:** Keeps the core `ff5.8` skill bundle 100% verbatim and free of fragile prose approximations of stateful/dice engines, while creating a clean architectural path (`SKILL.md` + `scripts/`) for deterministic stateful modules later.
- **Trade-offs:** Core `Complete` agents launch with two companion skills (`ff5.8-hq-npc-genesis` and `ff5.8-psychology-vad-instincts`) until scripted stateful skills land under `VAN-71`.
