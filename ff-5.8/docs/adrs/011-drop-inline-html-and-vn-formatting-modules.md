# ADR 011: Drop Inline HTML Pop-Ins and Visual Novel Formatting Gimmicks

- **Status:** Accepted
- **Date:** 2026-12-21
- **Refs:** VAN-68, P-VAN-21

## Context
Both source presets include raw inline HTML and Visual Novel presentation toggles (`Pop in Graphics`, `Colored Dialogue`, `Twitter X Feed`, `Onomatopoeia Mode`) designed for SillyTavern's HTML-enabled chat bubbles and regex styling suite.

## Decision
Mark all raw inline HTML and Visual Novel presentation gimmicks as **`Dropped`**:
- **`👾Pop in Graphics 💻`** (explicitly dropped rather than mapped to Artifacts).
- **`🌈 Colored Dialogue 2.0 VN🖍️`** (Complete-only; requires regexes `R14`–`R20`) and **`🌈 Colored Dialogue VN🖍️ copy`** (deprecated `<font color>` HTML).
- **`📲Twitter X Feed 🎨`** (raw HTML live-audience card).
- **`💥Onomatopoeia Mode 🔊`** (comic-book SFX).

## Consequences
- **Positive:** Keeps chat output clean, readable Markdown across both LobeHub web/desktop/mobile and future `silly-assistant` harnesses without HTML sanitization breakage.
- **Trade-offs:** In-chat faux phone/terminal HTML graphics are not generated automatically (users can still explicitly request LobeHub Artifacts when desired).
