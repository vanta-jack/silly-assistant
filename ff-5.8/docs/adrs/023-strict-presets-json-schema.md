# ADR 023: Strict User-Facing `presets.json` Schema (`additionalProperties: false`)

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
Early prototypes of `presets.json` included internal provenance keys (`sourceCaseStudy: "ff-5.8"`, `adrRefs`) mixed alongside user-facing toggle definitions, leaking internal development metadata into end-user deliverables.

## Decision
Enforce a strict user-facing JSON schema (`additionalProperties: false`) for `skills/ff5.8-configure/assets/presets.json`, validated deterministically in CI by `scripts/audit-boundaries.mjs`:
- **Allowed top-level keys:** `schemaVersion`, `presets`.
- **Allowed per-preset keys:** `id`, `name`, `family` (`"micro" | "complete" | "custom"`), `description`, `badge`, `knobs`, `skills`.
- Any unknown or internal metadata key (`sourceCaseStudy`, `adrRefs`, `prunedFrom`, etc.) causes Layer 1 CI to fail immediately.

## Consequences
- **Positive:** Eliminates an entire class of internal-metadata leaks structurally while keeping `presets.json` clean, readable, and user-extensible.
- **Trade-offs:** Adding genuinely new top-level or preset-level fields in future versions requires an explicit schema update in `scripts/audit-boundaries.mjs`.
