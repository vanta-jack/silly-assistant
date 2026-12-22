# ADR 024: Strict User-Facing vs. Internal Surface Boundary

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, VAN-70, P-VAN-21

## Context
Early HTML previews leaked internal development artifacts (`ADRs 001–015`, Linear ticket IDs, SillyTavern pruning rationale, dropped-feature notes, and internal case-study IDs) directly into user-facing UI copy, tooltips, code comments, and JSON keys.

## Decision
Establish a hard architectural firewall between **User-Facing Surfaces** and **Internal Surfaces** (codified in `AGENTS.md` §5):
- **User-Facing Surfaces:** `skills/**` (`*.html`, `SKILL.md`, `presets.json`, `assets/*`), compiled `systemRole` outputs, and user-facing `README.md` / guides. Must describe only what features do for the end user today—never ADRs, Linear IDs, `AGENTS.md`, internal repo paths (`ff-5.8`, `docs/adrs/`, `workspace/`, `.agents/`), or SillyTavern migration/pruning history. *(Root `README.md` alone may state the repository's high-level purpose of converting SillyTavern presets, while still excluding ADRs, tickets, and pruning logs.)*
- **Internal Surfaces:** `<case-study>/docs/adrs/*`, `<case-study>/docs/references/*`, `<case-study>/workspace/*`, `AGENTS.md`, `scripts/*`, `.github/*`, `.agents/*`, and Linear issues.

## Consequences
- **Positive:** End-user deliverables stay clean, self-contained, and product-grade while internal audit trails remain thorough and non-destructive.
- **Trade-offs:** Requires automated boundary checking (ADR 025) to prevent accidental regression during rapid agent-assisted authoring.
