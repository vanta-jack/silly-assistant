# ADR 022: Zero-Dependency Client-Side Express ZIP Export in `configure.html`

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
LobeHub's `Upload Zip` importer accepts individual `.zip` skill packages (and does not support bulk-importing multiple skills from deeply nested directories), while private GitHub repositories cannot be imported directly via unauthenticated GitHub URLs. Additionally, sandboxed HTML preview environments (LobeHub Artifacts, Antigravity preview) enforce strict CSP rules blocking third-party CDN libraries such as JSZip.

## Decision
Embed a **zero-dependency, pure-JavaScript PKZIP (Store + IEEE 802.3 CRC-32 + UTF-8) generator** directly inside `skills/ff5.8-configure/assets/configure.html`:
- Provide per-skill **Download `.zip`** express buttons (`ff5.8-configure.zip`, `ff5.8-hq-npc-genesis.zip`, `ff5.8-psychology-vad-instincts.zip`) formatted for immediate LobeHub single-skill upload (`ff5.8-configure.zip` dynamically bundles `SKILL.md`, pristine `assets/configure.html`, and the user's current `assets/presets.json`).
- Provide **Download Active Individually (LobeHub)**, **Download Active Bundle (`.zip`)**, and **Download All Skills (`.zip`)** express actions.

## Consequences
- **Positive:** Works 100% offline with zero third-party script dependencies; bridges private-repo friction for LobeHub users immediately from any browser or Artifact preview.
- **Trade-offs:** Requires keeping `configure.html`'s embedded `SKILL_MD` and `INITIAL_PRESETS` synchronized with canonical repo files, enforced deterministically by `scripts/audit-source-fidelity.mjs`.
