# ADR 016: Verbatim Source Block Preservation & Zero Unsolicited Adaptation

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
During initial drafting of the `/configure` builder and companion `SKILL.md` packages, retained prompt blocks from `Freaky Frankenstein 5.8 COMPLETE.json` and `Freaky Frankenstein 6 Micro+.json` were paraphrased, condensed, and augmented with unrequested assistant/brainstorming additions (including silently dropping 14 terms from `Banned Word List`, softening `NPC Instincts`, and inventing extra banned names and critique frameworks). Re-authoring battle-tested preset text degrades prompt craft and blurs provenance between the source preset and authorized additions.

## Decision
1. **Verbatim Extraction Default:** Every retained Freaky Frankenstein prompt block (in `configure.html`) and extracted standalone skill (`skills/ff5.8-*/SKILL.md`) MUST be copied **verbatim** from the reference JSON under `ff-5.8/docs/references/`.
2. **Strictly Mechanical Sanitization Only (F2-A):** Only explicitly authorized mechanical cleanups are permitted on retained source text:
   - Strip SillyTavern editor-only `{{//...}}` comments and `{{trim}}` tags.
   - Strip unexecutable SillyTavern runtime macro tokens/lines (`{{setvar::...}}`, `{{getvar::...}}`, `{{roll::...}}`).
   - Preserve all surrounding plain-text lines verbatim (zero paraphrasing, zero summarizing, zero silent censoring).
   - **Keep `{{user}}` verbatim temporarily** until live prompt evaluation determines whether and how to transform it.
3. **Zero Unsolicited Additions:** Do not add new modes, examples, extra banned words, or critique frameworks to retained toggles or skills without explicit user sign-off and an accepted ADR.
4. **Deterministic Verification:** Track every retained block and its allowed mechanical transforms in `scripts/source-fidelity.manifest.json`, verified automatically in CI by `scripts/audit-source-fidelity.mjs`.

## Consequences
- **Positive:** Preserves the exact craft, Telewire density, and full vocabulary of `5.8 COMPLETE` and `6 Micro+`; prevents silent AI-slop degradation and unauthorized fabrications.
- **Trade-offs:** Retained `Main Prompt` and `CoT` blocks keep their original plain-text RP wording alongside the stripped macros, relying cleanly on the top-precedence `<assistant_mode>` additive block (ADR 017) when Assistant Mode is ON.
