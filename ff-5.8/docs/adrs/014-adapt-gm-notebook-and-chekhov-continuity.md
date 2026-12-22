# ADR 014: Adapt `GM's Notebook` and Dice-Free `Chekhov's Gun` as a Continuity Scratchpad Skill

> [!NOTE]
> **Superseded by [ADR 019](./019-drop-gm-notebook-and-chekhov-defer-to-scripted-skills.md)**. Retained verbatim for historical provenance; `GM's Notebook` and `Chekhov's Gun` are dropped from the core prompt-only scope and deferred to scripted `ff5.8-*` skills (`VAN-71`).

- **Status:** Superseded by ADR 019
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
`5.8 COMPLETE`'s `📒 GM's Notebook` (`[R]` Reminder, `[T]` Thread, `[D]` Debug) and `🔫Chekhov's Gun` (narrative debt / foreshadowing payoff tracking) solve a real long-horizon problem for both multi-turn brainstorming and long-form prose continuity. However, SillyTavern's raw-HTML `<internal_states>` emission + `5× {{roll::1d20}}` dice math cannot run cleanly in LobeHub without token bloat.

## Decision
Keep and adapt **`GM's Notebook` + dice-free `Chekhov's Gun` callbacks** for the **`Complete`** family as an optional **Agent Skill (`continuity-scratchpad/SKILL.md`) backed by LobeHub Agent Documents** (topic-linked), wired via a proactive skill-routing toggle in `/configure` (per ADR 006):
- `[R]` Permanent Constraints / Canon / User Directives (never pruned).
- `[T]` Active Threads / Plot Arcs / Open Idea Branches.
- `[C]` Parked Ideas & Foreshadowing Callbacks (`Active` / `Condition-Locked` / `Paid Off` — no d20 rolls or turn-age dice math).
- `[D]` Logic / Continuity / Assumption Audits.

## Consequences
- **Positive:** Gives `Complete` genuine out-of-band persistent memory across turns with zero chat-history HTML bloat and zero regex dependency.
- **Trade-offs:** Requires LobeHub **Agent Mode** with the built-in `Documents` capability enabled; tool-approval friction should be verified in the LobeHub desktop handoff ticket.
