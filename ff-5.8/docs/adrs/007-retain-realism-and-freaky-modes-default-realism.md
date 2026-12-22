# ADR 007: Mandatory Retention of Realism Mode (Default ON) and Freaky Mode

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
Both `5.8 COMPLETE` and `6 Micro+` include `Realism Mode` and `Freaky Mode`, but `6 Micro+` flipped the default to `Freaky Mode` (always-on explicit NSFW), whereas `5.8 COMPLETE` defaulted to `Realism Mode` (conditional, slow-burn).

## Decision
Retain **both `Realism Mode` and `Freaky Mode` as mandatory knobs** in both the `Complete` and `Micro` families, standardizing **`Realism Mode` as the default ON state** across both families (overriding `6 Micro+`'s default-ON `Freaky Mode`). Both modes remain selectable via starter presets (`[Slow Burn]` vs. `[Freaky]`) and via the intensity toggle in `configure.html`.

## Consequences
- **Positive:** Guarantees consistent, non-intrusive Realism defaults out of the box across Complete and Micro while preserving full Freaky Mode access on demand.
- **Trade-offs:** When `Assistant Mode` and `Freaky Mode` are both ON, `Freaky Mode` must be scoped clearly so it drives unvarnished, explicit/taboo-friendly candid ideation without injecting irrelevant anatomy prose into unrelated tasks.
