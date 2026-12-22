# ADR 017: Additive-Only `Assistant Mode` Override Block (Default ON)

- **Status:** Accepted
- **Supersedes:** [ADR 003](./003-assistant-mode-override-default-on.md)
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
ADR 003 introduced `Assistant Mode` as a top-precedence override, but its third bullet authorized modifying individual retained source blocks with inline "mode-scoping" clauses. In practice, that coupled `Assistant Mode` into every retained block and led to widespread paraphrasing and unsolicited assistant-scope rewrites.

## Decision
Implement **`Assistant Mode`** strictly as a **single, orthogonal, toggleable additive block** controlled by a binary **ON/OFF switch (Default ON)** in `configure.html` and `presets.json`:
- When **ON**, `configure.html` prepends the single approved `<assistant_mode priority="top">` block immediately before the untouched verbatim source blocks.
- When **OFF**, `<assistant_mode>` is omitted and the compiled `systemRole` contains only the untouched verbatim source blocks (plus any enabled proactive skill-routing pointers).
- No retained source block or companion `SKILL.md` may be mutated to add inline `Assistant Scope`, `Mode Scope Guard`, or brainstorming sections.

## Consequences
- **Positive:** Clean separation of concerns—users can toggle `Assistant Mode` ON/OFF without altering a single byte of the underlying Freaky Frankenstein prompt blocks; directly reusable as a harness-neutral `silly-assistant` composition pattern.
- **Trade-offs:** Precedence over lower-level verbatim RP/DM imperatives in `Main Prompt` and `CoT` relies on `<assistant_mode priority="top">` and should be verified empirically on target models (`VAN-69`).
