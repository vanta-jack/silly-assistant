# ADR 020: Verbatim Retention of Optional Prose Toggles (`POV`, `Spectacle Combat`, `Anti-Omniscient`)

- **Status:** Accepted
- **Supersedes:** [ADR 012](./012-retain-optional-prose-writing-toggles.md)
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
ADR 012 retained `POV`, `Spectacle Combat Physics`, and `Anti-Omniscient NPCs and Thoughts` as optional toggles in `/configure`, but added an unsolicited brainstorming adaptation clause for `Anti-Omniscient` (*"adaptable as epistemic rigor / non-assumption hygiene in brainstorming"*), which resulted in rewriting the block in `configure.html`.

## Decision
Retain **`POV` (`1st`, `2nd`, `3rd`, `Hybrid`)**, **`⚔️ Spectacle Combat Physics 💥`**, and **`🧘Anti-Omniscient NPCs and Thoughts 💥🧠`** as optional toggles in `configure.html` and `presets.json` using each family's **verbatim** source block from `5.8 COMPLETE.json` or `6 Micro+.json` (stripping only `{{//...}}` and `{{trim}}`; preserving `{{user}}` per ADR 016), with zero invented brainstorming adaptations.

## Consequences
- **Positive:** Preserves full source fidelity for every optional prose knob across both `Complete` and `Micro` families.
- **Trade-offs:** None; when `Assistant Mode` is ON, the top-precedence `<assistant_mode>` block governs output framing cleanly without rewriting these toggles.
