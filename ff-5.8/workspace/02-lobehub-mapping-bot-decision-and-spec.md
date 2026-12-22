# Freaky Frankenstein → LobeHub: Comparison, `/configure` Architecture, ADRs & `silly-assistant` Spec Separation

- **Linear Issue:** [VAN-68](https://linear.app/vantalab/issue/VAN-68/compare-freaky-frankenstein-presets-and-propose-the-assistant) · **Handoff Verification Issue:** [VAN-69](https://linear.app/vantalab/issue/VAN-69) · **Project:** [P-VAN-21 — Adapt Freaky Frankenstein for LobeHub](https://linear.app/vantalab/project/adapt-freaky-frankenstein-for-lobehub-2555dd6659cd)
- **Feature Inventories (Megapruned, Non-Destructive):**
  - [01-features-freaky-frankenstein-5.8-complete.md](./01-features-freaky-frankenstein-5.8-complete.md) (`Freaky Frankenstein 5.8 COMPLETE.json`)
  - [01-features-freaky-frankenstein-5.8-micro.md](./01-features-freaky-frankenstein-5.8-micro.md) (`Freaky Frankenstein 6 Micro+.json`)
- **Atomic ADRs:** [`ff-5.8/docs/adrs/001-*.md` – `015-*.md`](../docs/adrs/)
- **Repo Working Rules:** [`AGENTS.md`](../../AGENTS.md)

---

## 1. Cross-Preset Comparison: `5.8 COMPLETE` vs. `6 Micro+`

`6 Micro+` is **not** simply `5.8 COMPLETE` with fewer tokens. It is a generational branch (`FF5` → `FF6`) with a different prompt architecture, a different psychology model, **7 default behavioral flips**, and several dropped rules and latent bugs.

| Dimension | `5.8 COMPLETE` | `6 Micro+` | Approved Decision (ADRs `001`–`015`) |
| --- | --- | --- | --- |
| **Prompt Count & Sent Size** | `64` prompts (`37` enabled) · `~41,331` sent chars (~`10.3k` tok) | `45` prompts (`24` enabled) · `~11,849` sent chars (~`3.0k` tok) | Keep **strictly separate** Complete & Micro prompt families (`ADR 002`). |
| **Authoring Style** | Natural-language prose + descriptive XML tags (`<system_state>`, `<prose_rules>`, `<npc_voice>`) | **FrankenWIRE / Telewire TRP** (`ban X -> Y`, compact tags `<sys>`, `<prose>`, `<agency>`) | Preserve each family's native authoring style; test adherence in `VAN-69`. |
| **Runtime Macro Engine** | **Heavy:** `36` `{{setvar}}`, `48` `{{getvar}}`, `14` `{{roll::1d20}}` | **Zero** `setvar`/`getvar`/`roll` macros (`1` `{{user}}`, `1` `{{char}}` only) | Drop ST runtime macros (`ADR 010`); replace dynamic assembly with compile-time `/configure` (`ADR 004`). |
| **Stateful Simulation** | Full **10-module `Internal States`** engine + `🎲RPG Mode⚔️` | Removed; replaced by one standalone `role: system` `<thoughts>` box (missing `</details>`) | Drop RP game mechanics (`ADR 009`); adapt Complete's `GM's Notebook` + dice-free `Chekhov` into `continuity-scratchpad/SKILL.md` backed by Agent Documents (`ADR 014`). |
| **Psychology Engine** | Explicit `🎭NPC Instincts (9) + VAD Emotions` | Removed; replaced inside CoT Task 1 by **Method Acting** (`3–5 emotions`) | Adapt Complete's `NPC Instincts + VAD` as optional `psychology-vad-instincts/SKILL.md` (`ADR 015`). |
| **Chain of Thought (CoT)** | 4 options (`MAX`, `BOLT` **[ON]**, `Opus BOLT`, `Micro`) at `role: user, depth: 0` | 2 new options (`Slow/Smart`, `FAST` **[ON]**) at `role: user, depth: 0` | **Complete drops `5.8 Micro CoT`** (`ADR 002`); all retained CoTs mode-scoped so `"I am NOT a helpful AI assistant"` never fights `Assistant Mode` (`ADR 003`). |
| **Default Flips (7 Total)** | Cinematic Realism **ON**, Realism NSFW **ON**, Embellish **ON**, Spectacle Combat **ON**, HQ NPC Genesis **ON**, Colored Dialogue 2.0 **ON**, BOLT CoT **ON** | Story Mode **ON**, **Freaky NSFW ON**, Anti-Parrot **ON**, Spectacle Combat **OFF**, HQ NPC Creation **OFF**, Hex Color **ON**, Micro FAST CoT **ON** | Standardize **`Assistant Mode: ON`** (`ADR 003`) and **`Realism Mode: ON`** (`ADR 007`) as default across both families; `Freaky Mode` mandatory toggle on both. |
| **Nuanced Rule Deltas** | `Voice 2.0` has explicit anti-therapy-speak, anti-validation, anti-mirroring, anti-abstract-philosophy bans; includes 2 Gemini NSFW toggles. | Drops anti-therapy-speak/validation from `NPC Voice`; adds `ban anaphora pronoun-verb loops` to `Cinematic Realism`; drops Gemini NSFW toggles. | Preserve each family's distinct strengths (`Complete` keeps `Voice 2.0` + Gemini NSFW; `Micro` stays lean Telewire with `anaphora` ban). |
| **Bundled Regex Scripts** | `36` scripts (`35` ON, `1` OFF) | **Exact same `36` scripts** (`23` orphaned!) | All `36` marked `Dropped` (`ADR 010`); `Gemini Money Shot` dropped (`ADR 008`). |
| **Sampling Parameters** | **Absent** in JSON | **Absent** in JSON | Configured per Agent/model in LobeHub `LobeAgentConfig.params`. |
| **Latent Source Bugs / Drift** | `Main Prompt` says `5.6`; `3` vs `4` msg dedup mismatch; `R35` orphaned; `Icebreaker` ON despite readme warning. | `Main Prompt` cites deleted `gem nsfw`; `Freaky Mode` cites deleted `lust meter`; `<thoughts>` missing `</details>`; `Embellish` (`<cowriter>`) conflicts with CoT (`<autonomy>`). | Fixed cleanly during compilation in `/configure`. |

---

## 2. Official LobeHub Documentation Research

Grounded in official LobeHub docs (`lobehub.com/docs`, December 2026):
- [Agent Guide](https://lobehub.com/docs/usage/getting-started/agent) · [Connectors & Skills](https://lobehub.com/docs/usage/agent/connectors) · [Memory](https://lobehub.com/docs/usage/getting-started/memory) · [Resource Library](https://lobehub.com/docs/usage/getting-started/resource) · [Agent Groups](https://lobehub.com/docs/usage/agent/agent-team) · [Glossary](https://lobehub.com/docs/glossary) · [Environment Variables (`DEFAULT_AGENT_CONFIG`)](https://lobehub.com/docs/self-hosting/environment-variables/basic) · [Feature Development (`LobeAgentConfig`)](https://lobehub.com/docs/development/basic/feature-development) · [Chat API Internals](https://lobehub.com/docs/development/basic/chat-api)

### 2.1 Supported LobeHub Primitives & Approved Mappings

| LobeHub Primitive | Official Behavior | Approved Freaky Frankenstein Mapping |
| --- | --- | --- |
| **Agent `systemRole`** | Single persistent system prompt per Agent (Agent Profile). | Compiled output of **`/configure`**: `Assistant Mode` override + selected Complete/Micro core, Intensity (`Realism`/`Freaky`), Prose Engine knobs, optional Jailbreaks, CoT tier, and compact **Proactive Skill Routing** directives (`ADR 003`–`008`). |
| **Model & `LobeAgentConfig.params`** | Per-agent default `provider`, `model`, `temperature`, `top_p`, penalties, `max_tokens`. | Model-specific defaults set per Agent in LobeHub. |
| **Skills (`SKILL.md` + `references/` + `scripts/`)** | Imported via GitHub, URL, or ZIP (`.skill`). Activation modes: **Pinned**, **Auto**, **Disabled**. | 4 modular Skills (`ADR 004`, `006`, `013`, `014`, `015`): `/configure` (`SKILL.md` + `configure.html` + `presets.json`), `hq-npc-genesis`, `continuity-scratchpad` (Complete), and `psychology-vad-instincts` (Complete). |
| **Agent Documents (Built-in `Documents`)** | Persistent Agent-level or Topic-linked notes/reports managed by the Agent. | Backs `continuity-scratchpad` (adapted `GM's Notebook` `[R]/[T]/[D]` + dice-free `Chekhov` `[C]` callbacks) without chat-history HTML bloat (`ADR 014`). |
| **Artifacts (Built-in)** | Dedicated preview panel for interactive HTML/JS/CSS/SVG without needing a sandbox. | Renders `configure.html` interactively inside LobeHub when `/configure` is invoked (`ADR 004`); `Pop in Graphics` itself is `Dropped` (`ADR 011`). |
| **Memory** | White-box extracted personal context across conversations. | Replaces ST `Persona Description` (`ADR 010`). |
| **Resource Library (Knowledge Base / RAG)** | Vector-chunked uploaded files for semantic retrieval. | Closest match for ST Lorebook/World Info (`ADR 010`), noting semantic RAG ≠ exact keyword triggers. |
| **Chat Mode vs. Agent Mode** | Per-conversation switch: **Agent Mode** enables tools/skills/docs/memory; **Chat Mode** is plain conversation with fewer tokens and no tools. | Because core Prose Engine & Intensity knobs compile directly into `systemRole` (`ADR 005`), every configured bot works in **both** Chat Mode and Agent Mode; proactive skill-routing directives include a graceful fallback when Chat Mode disables tools (`ADR 006`). |
| **Native Chain of Thought** | `fetchSSE` streams and renders `reasoning` events separately from final text. | Replaces `R21`/`R22` (`Hapuppy Hide/Delete Thoughts`) and `R07`/`R08` (`ADR 010`). |

### 2.2 Hard Gaps & Deferred Live Verification (`VAN-69`)

- **No client-side regex engine:** All 36 regexes & `Gemini Money Shot` (`$$` encoding) are `Dropped` (`ADR 008`, `010`).
- **No runtime ST macro engine:** Replaced by compile-time assembly in `/configure` (`ADR 004`, `010`).
- **No `role: assistant` pre-history or multi-slot `role: user, depth: 0` injection:** Jailbreaks and CoTs compile into `systemRole` with clear model caveats (`ADR 008`).
- **Hands-on desktop verification deferred to [`VAN-69`](https://linear.app/vantalab/issue/VAN-69):** Because the remote Antigravity environment lacks LobeHub Desktop, live verification of `/configure` Artifact rendering, `lh` CLI updates, proactive `Auto` Skill triggering, Agent Documents approval UX, `inputTemplate`, and raw `<think>` rendering is captured as a handoff issue for any desktop-capable agent + `vanta-jack`.

---

## 3. Approved Architecture: `/configure` System Prompt Builder + Verbatim Source Blocks + Additive `Assistant Mode`

Instead of locking into 1 or 2 static bots or paraphrasing source blocks, we adopted a **verbatim compile-time architecture** (`ADR 002`, `004`, `005`, `006`, `016`, `017`, `021`, `022`):

```mermaid
flowchart TD
    SRC["Immutable Reference JSONs\n(5.8 COMPLETE.json | 6 Micro+.json)"] -->|"Verbatim Copy\n(ST macro strip only)"| UI["skills/ff5.8-configure/assets/configure.html\n(System Prompt Builder + Express ZIPs)"]
    PJ["skills/ff5.8-configure/assets/presets.json\n(Starter + User Custom Presets)"] --> UI
    ADD["Single Additive Block\n(<assistant_mode> Switch — Default ON)"] --> SR
    UI --> SR["Compiled systemRole\n- Additive <assistant_mode> (if ON)\n- Untouched Verbatim Source Blocks\n- Compact Proactive Skill Routing"]
    UI --> ZIP["Express .zip Packages\n(ff5.8-configure.zip,\nff5.8-hq-npc-genesis.zip,\nff5.8-psychology-vad-instincts.zip)"]
    SR --> LH["LobeHub Agent(s)\n(Any number of Complete / Micro / Custom bots)"]
```

### Starter Presets (`skills/ff5.8-configure/assets/presets.json`)
1. **`Micro Assistant [Minimal]`** — Leanest standalone `6 Micro+` Telewire blocks, `Assistant Mode: ON`, `Realism Mode`, `Cinematic Realism`, `Anti-Parrot`, `Banned Word List`, `Realistic NPCs`, no CoT.
2. **`Micro Assistant [Slow Burn]`** — Standalone `6 Micro+` Telewire blocks, `Assistant Mode: ON`, `Realism Mode`, `Cinematic Realism`, `Anti-Parrot`, `Voice`, `Anti-Omniscient`, `MICRO CoT FAST`, `ff5.8-hq-npc-genesis` routing.
3. **`Micro Assistant [Freaky]`** — Standalone `6 Micro+` Telewire blocks, `Assistant Mode: ON`, `Freaky Mode`, `Story Mode`, `Anti-Parrot`, `Voice`, `MICRO CoT FAST`, `ff5.8-hq-npc-genesis` routing.
4. **`Complete Assistant [Slow Burn]`** — `5.8 COMPLETE` verbatim blocks (zero Micro overlap), `Assistant Mode: ON`, `Realism Mode`, `Cinematic Realism`, `Voice 2.0`, `Anti-Parrot`, `Anti-Omniscient`, `BOLT CoT`, `ff5.8-hq-npc-genesis` routing.
5. **`Complete Assistant [Freaky]`** — `5.8 COMPLETE` verbatim blocks, `Assistant Mode: ON`, `Freaky Mode`, `Cinematic Realism`, `Voice 2.0`, `BOLT CoT`, `ff5.8-hq-npc-genesis` & `ff5.8-psychology-vad-instincts` routing.
6. **`Customize`** — Binary **`Assistant Mode` ON/OFF switch** + full manual toggles for every retained verbatim block + **Save Preset** into `presets.json` + **Express `.zip` Download**.

*(Stateful/dice-driven modules including `GM's Notebook` and `Chekhov's Gun` are dropped from the core prompt-only scope per `ADR 019` and deferred to scripted `ff5.8-*` skills in [`VAN-71`](https://linear.app/vantalab/issue/VAN-71).)*

---

## 4. `silly-assistant` Open Spec: 3-Layer Architectural Separation

Per [`AGENTS.md`](../../AGENTS.md), every artifact and ADR keeps three layers cleanly decoupled:

1. **Harness-Neutral Open Spec & Playbook (`silly-assistant` Core):**
   - Verbatim source preservation + authorized-only mechanical ST macro stripping (`ADR 016`, `AGENTS.md` §6).
   - Single orthogonal additive `<assistant_mode>` override block (`ADR 017`).
   - Declarative strict-schema `presets.json` (`ADR 023`) + self-contained `configure.html` with offline Express `.zip` export (`ADR 022`).
   - `proactive_skill_routing` pattern (`ADR 006`) + strict User-Facing vs. Internal Surface Boundary (`ADR 024`) + Two-Layer PR CI & portable `.agents/skills/audit-silly-assistant` / Antigravity subagent delegation (`ADR 025`).
2. **Source-Specific Decisions (Freaky Frankenstein Case Study — `ff-5.8/docs/adrs/`):**
   - Complete (`5.8 COMPLETE`) vs. Micro (`6 Micro+`) strict family split (`ADR 002`), Realism default + Freaky mandatory (`ADR 007`), optional Jailbreaks minus `Gemini Money Shot` (`ADR 008`), dropped RP/HTML/regex/stateful modules (`ADR 009`–`011`, `019`, `VAN-71`), verbatim optional prose toggles (`ADR 020`), and verbatim extracted skills (`ADR 013`, `018`, `021`).
3. **Target-Specific Mapping (LobeHub v2):**
   - Compiled `systemRole` + `LobeAgentConfig.params` + individual LobeHub `.zip` skill packages (`skills/ff5.8-*/`) + `Artifacts` preview + `lh` CLI integration + `Chat Mode` / `Agent Mode` fallback handling (`VAN-69`).

---

## 5. Atomic ADR Index (`ff-5.8/docs/adrs/`)

- [`001-dual-purpose-assistant-and-prose-scope.md`](../docs/adrs/001-dual-purpose-assistant-and-prose-scope.md)
- [`002-separate-complete-and-micro-preset-families.md`](../docs/adrs/002-separate-complete-and-micro-preset-families.md)
- ~~[`003-assistant-mode-override-default-on.md`](../docs/adrs/003-assistant-mode-override-default-on.md)~~ *(Superseded by ADR 017)*
- [`004-configure-skill-system-prompt-builder.md`](../docs/adrs/004-configure-skill-system-prompt-builder.md)
- [`005-prose-engine-compiled-in-configure.md`](../docs/adrs/005-prose-engine-compiled-in-configure.md)
- [`006-proactive-skill-routing-toggles-in-configure.md`](../docs/adrs/006-proactive-skill-routing-toggles-in-configure.md)
- [`007-retain-realism-and-freaky-modes-default-realism.md`](../docs/adrs/007-retain-realism-and-freaky-modes-default-realism.md)
- [`008-optional-jailbreak-toggles-both-modes.md`](../docs/adrs/008-optional-jailbreak-toggles-both-modes.md)
- [`009-drop-rp-simulation-and-game-mechanics.md`](../docs/adrs/009-drop-rp-simulation-and-game-mechanics.md)
- [`010-drop-sillytavern-runtime-plumbing-and-regexes.md`](../docs/adrs/010-drop-sillytavern-runtime-plumbing-and-regexes.md)
- [`011-drop-inline-html-and-vn-formatting-modules.md`](../docs/adrs/011-drop-inline-html-and-vn-formatting-modules.md)
- ~~[`012-retain-optional-prose-writing-toggles.md`](../docs/adrs/012-retain-optional-prose-writing-toggles.md)~~ *(Superseded by ADR 020)*
- [`013-extract-hq-npc-genesis-as-agent-skill.md`](../docs/adrs/013-extract-hq-npc-genesis-as-agent-skill.md)
- ~~[`014-adapt-gm-notebook-and-chekhov-continuity.md`](../docs/adrs/014-adapt-gm-notebook-and-chekhov-continuity.md)~~ *(Superseded by ADR 019)*
- ~~[`015-adapt-npc-instincts-and-vad-lens.md`](../docs/adrs/015-adapt-npc-instincts-and-vad-lens.md)~~ *(Superseded by ADR 018)*
- [`016-verbatim-source-block-preservation.md`](../docs/adrs/016-verbatim-source-block-preservation.md)
- [`017-additive-only-assistant-mode-override.md`](../docs/adrs/017-additive-only-assistant-mode-override.md) *(Supersedes ADR 003)*
- [`018-verbatim-npc-instincts-vad-skill.md`](../docs/adrs/018-verbatim-npc-instincts-vad-skill.md) *(Supersedes ADR 015)*
- [`019-drop-gm-notebook-and-chekhov-defer-to-scripted-skills.md`](../docs/adrs/019-drop-gm-notebook-and-chekhov-defer-to-scripted-skills.md) *(Supersedes ADR 014)*
- [`020-verbatim-optional-prose-toggles.md`](../docs/adrs/020-verbatim-optional-prose-toggles.md) *(Supersedes ADR 012)*
- [`021-top-level-ff58-skill-package-layout.md`](../docs/adrs/021-top-level-ff58-skill-package-layout.md)
- [`022-client-side-express-zip-export-in-configure.md`](../docs/adrs/022-client-side-express-zip-export-in-configure.md)
- [`023-strict-presets-json-schema.md`](../docs/adrs/023-strict-presets-json-schema.md)
- [`024-user-facing-vs-internal-surface-boundary.md`](../docs/adrs/024-user-facing-vs-internal-surface-boundary.md)
- [`025-two-layer-pr-audit-and-portable-audit-skill.md`](../docs/adrs/025-two-layer-pr-audit-and-portable-audit-skill.md)

