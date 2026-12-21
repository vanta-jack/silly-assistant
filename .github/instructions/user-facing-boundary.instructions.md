---
applyTo: "**/*.html,**/SKILL.md,**/presets.json,README.md"
---

# User-Facing Surface Boundary Audit

You are reviewing a **User-Facing Surface** (`*.html`, `SKILL.md`, `presets.json`, or `README.md`).
End users consume these files directly. They must contain **zero internal development, architecture, or migration metadata**.

## Flag as a Boundary Violation (High Priority)

Flag any line — including visible UI copy, tooltips, HTML/CSS/JS comments, JSON keys/values, skill instructions, or compiled prompt templates — that leaks:

1. **Internal architecture or decision logs (explicit or paraphrased):**
   - Explicit ADR references (`ADR 004`, `ADRs 001–015`, `docs/adrs/`).
   - Paraphrased references to internal decision records or logs (e.g., *"consult the numbered architecture decision log"*, *"per our design decision record"*, *"as agreed during review"*).
2. **Issue trackers, governance files, or internal repo paths:**
   - Ticket/project IDs (`VAN-68`, `P-VAN-21`), `AGENTS.md`, `docs/references/`, `workspace/`, case-study IDs (`ff-5.8`), or `file://` URIs.
   - Paraphrased references to handoff tickets or internal audit spreadsheets/inventories.
3. **Migration, porting, or pruning history (explicit or paraphrased):**
   - Explaining what was removed, stripped out, replaced, or dropped from an earlier preset or another chat platform (e.g., *"unlike the tabletop/roleplay preset we migrated from"*, *"we stripped out turn-based stat tracking during cleanup"*, *"removed inline scene graphics to fit this platform"*, *"intentionally dropped"*, *"previously split into two editions during redesign"*).
   - Source-platform plumbing jargon (`SillyTavern`, `ST-only`, `ST assistant-role slot`, `depth-0 injection`, `{{setvar}}`, `{{getvar}}`, `{{roll::...}}`) in `*.html`, `SKILL.md`, or `presets.json`.
4. **Internal metadata keys in JSON or JS state:**
   - Non-user-facing keys such as `sourceCaseStudy`, `adrRefs`, `prunedFrom`, `migrationNotes`, or internal ticket references.

## Concrete Examples

- **Bad (flag this):** `// Split into separate families per our architectural decision log; stripped tabletop RPG stat tracking.`
- **Good (accept this):** `// Micro and Complete profiles compile independent system prompts tailored to their mode.`
- **Bad (flag this):** `Note: Inline scene graphics and legacy jailbreak toggles were removed during preset cleanup.`
- **Good (accept this):** *(Omit entirely — only describe options that actually exist for the user.)*

## What to Ignore

- Do **not** flag internal documentation under `docs/adrs/`, `docs/references/`, `workspace/`, `AGENTS.md`, `scripts/`, or `.github/` — internal history and ADRs belong there.
- In the root `README.md` only, mentioning that this project turns SillyTavern presets into harness-neutral agent specs is intentional. Still flag any ADR numbers, ticket IDs, or internal pruning/migration logs in `README.md`.
