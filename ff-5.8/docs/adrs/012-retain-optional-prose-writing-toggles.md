# ADR 012: Retain POV, Spectacle Combat, and Anti-Omniscient as Optional Toggles

> [!NOTE]
> **Superseded by [ADR 020](./020-verbatim-optional-prose-toggles.md)**. Retained verbatim for historical provenance; the unsolicited brainstorming adaptation clause for `Anti-Omniscient` is removed in favor of strict verbatim retention.

- **Status:** Superseded by ADR 020
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
While pure RP game mechanics are dropped, several Freaky Frankenstein toggles directly enhance creative prose writing (and epistemic rigor) when explicitly requested, even though they would interfere if left active during default Assistant Mode.

## Decision
Retain the following as **optional toggles** inside `/configure` (inactive by default in Assistant Mode, activatable under `Customize` or Prose presets):
- **`POV` toggles** (`👀3rd person`, `👀2nd person`, `👀1st person`, `👀Hybrid POV`).
- **`⚔️ Spectacle Combat Physics 💥`** (for high-impact action prose).
- **`🧘Anti-Omniscient NPCs and Thoughts 💥🧠`** (character epistemic limits for prose, adaptable as epistemic rigor / non-assumption hygiene in brainstorming).

## Consequences
- **Positive:** Preserves Freaky Frankenstein's prose-writing power knobs without polluting default assistant responses.
- **Trade-offs:** Slightly expands the `Customize` panel in `configure.html`, mitigated by grouping them under a collapsible Prose Options section.
