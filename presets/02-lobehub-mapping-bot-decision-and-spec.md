# Freaky Frankenstein → LobeHub: Comparison, Mapping, Bot Architecture & `silly-assistant` Spec Separation

- **Linear Issue:** [VAN-68](https://linear.app/vantalab/issue/VAN-68/compare-freaky-frankenstein-presets-and-propose-the-assistant) · **Project:** [P-VAN-21 — Adapt Freaky Frankenstein for LobeHub](https://linear.app/vantalab/project/adapt-freaky-frankenstein-for-lobehub-2555dd6659cd)
- **Feature Inventories (Annotate Here):**
  - [01-features-freaky-frankenstein-5.8-complete.md](./01-features-freaky-frankenstein-5.8-complete.md) (`Freaky Frankenstein 5.8 COMPLETE.json`)
  - [01-features-freaky-frankenstein-5.8-micro.md](./01-features-freaky-frankenstein-5.8-micro.md) (`Freaky Frankenstein 6 Micro+.json`)

---

## 1. Cross-Preset Comparison: `5.8 COMPLETE` vs. `6 Micro+`

`6 Micro+` is **not** simply `5.8 COMPLETE` with fewer tokens. It is a generational branch (`FF5` → `FF6`) with a different prompt architecture, a different psychology model, **7 default behavioral flips**, and several dropped rules and latent bugs.

| Dimension | `5.8 COMPLETE` | `6 Micro+` | Practical Impact on Adaptation |
| --- | --- | --- | --- |
| **Prompt Count & Sent Size** | `64` prompts (`37` enabled) · `~41,331` sent chars (~`10.3k` tok) | `45` prompts (`24` enabled) · `~11,849` sent chars (~`3.0k` tok) | `6 Micro+` saves ~71% prompt tokens via both feature removal and Telewire compression. |
| **Authoring Style** | Natural-language prose + descriptive XML tags (`<system_state>`, `<prose_rules>`, `<npc_voice>`) | **FrankenWIRE / Telewire TRP** (`ban X -> Y`, compact tags `<sys>`, `<prose>`, `<agency>`) | Telewire is a strong candidate style for compact LobeHub `systemRole` prompts; needs live validation against prose clarity. |
| **Runtime Macro Engine** | **Heavy:** `36` `{{setvar}}`, `48` `{{getvar}}`, `14` `{{roll::1d20}}` | **Zero** `setvar`/`getvar`/`roll` macros (`1` `{{user}}`, `1` `{{char}}` only) | `6 Micro+` is nearly static and far easier to port; `5.8 COMPLETE` requires compiling or replacing dynamic macro composition. |
| **Stateful Simulation** | Full **10-module `Internal States`** engine (`DnD Sim`, `Agenda`, `GM's Notebook`, `Inventory`, `Relationships`, `Lust`, `World Sim`, `Chekhov's Gun`, `Internal Thoughts`, Master wrapper) + `🎲RPG Mode⚔️` | **Removed entirely**; replaced by one standalone `role: system` `<thoughts>` box (`Internal Thoughts and Position`) | `5.8 COMPLETE`'s `GM's Notebook`, `Chekhov's Gun` callbacks, and `RPG Mode` branching are valuable assistant-brainstorming concepts that `6 Micro+` discarded. |
| **Psychology Engine** | Explicit `🎭NPC Instincts (9) + VAD Emotions` system module | Removed; replaced inside CoT Task 1 by **Method Acting** (`3–5 active emotions & raw thoughts`) | Neither is needed verbatim for an assistant, though VAD/Instincts can serve as an optional human-factors lens. |
| **Chain of Thought (CoT)** | 4 options (`MAX`, `BOLT` **[ON]**, `Opus BOLT`, `Micro`) at `role: user, depth: 0` | 2 new options (`Slow/Smart`, `FAST` **[ON]**) at `role: user, depth: 0` | Both families share the goldmine **"Brainstorm 3 distinct compelling branches → pick best"** CoT step; `6 Micro+`'s `FAST CoT` (`2.3k` chars) is far leaner. |
| **Default Flips (7 Total)** | Cinematic Realism **ON**, Realism NSFW **ON**, Embellish **ON**, Spectacle Combat **ON**, HQ NPC Genesis **ON**, Colored Dialogue 2.0 **ON**, BOLT CoT **ON** | Story Mode **ON**, **Freaky NSFW ON**, Anti-Parrot **ON**, Spectacle Combat **OFF**, HQ NPC Creation **OFF**, Hex Color **ON**, Micro FAST CoT **ON** | Out of the box, `6 Micro+` is purple-prose + always-on explicit NSFW + anti-echo, while `5.8 COMPLETE` is gritty realism + conditional NSFW + co-writer embellish + full RPG sim! |
| **Nuanced Rule Deltas** | `Voice 2.0` has explicit **anti-therapy-speak, anti-psychoanalysis, anti-validation, anti-mirroring, anti-abstract-philosophy** bans; `Banned Words` has `37` entries; `Embellish` has `"continue"` nudge; includes 2 Gemini NSFW toggles. | **Drops** anti-therapy-speak/validation/mirroring from `NPC Voice`; **adds** `ban anaphora pronoun-verb loops` to `Cinematic Realism`; `Banned Words` changes to `33` entries; drops Gemini NSFW toggles. | **Best assistant DNA is a hybrid:** take `5.8 COMPLETE`'s anti-therapy-speak (`Voice 2.0`), `GM's Notebook`, `Chekhov` callbacks, `HQ NPC Genesis` 5-pick anti-cliché trick, and `Opus BOLT` creative-priority note + `6 Micro+`'s Telewire concision, `Anti-Parrot` default, and `anaphora loop` ban! |
| **Bundled Regex Scripts** | `36` scripts (`35` ON, `1` OFF); actively used by RPG HUD, Internal States, Color 2.0, Context Saver, Thoughts. | **Exact same `36` scripts** (byte-for-byte minus UUIDs) — **`23` are orphaned**! | Neither preset can run its regex suite natively in LobeHub. |
| **Sampling Parameters** | **Absent** in JSON | **Absent** in JSON | Must be explicitly specified for LobeHub (`LobeAgentConfig.params`). |
| **Latent Source Bugs / Drift** | `Main Prompt` readme says `5.6`; `3` vs `4` message dedup mismatch across CoTs; `R35` (`IMG_PROMPT`) orphaned; `Icebreaker` ON despite readme saying "turn on ONLY if getting refusals". | `Main Prompt` still references deleted `gem nsfw`; `Freaky Mode` still references deleted `lust meter`; `<thoughts>` template misses `</details>` and isn't caught by `R10` Context Saver; `Embellish` (`<cowriter>`) conflicts with CoT Task 6 (`<autonomy>`). | Documenting these prevents porting latent bugs into the LobeHub adaptation. |

---

## 2. Official LobeHub Documentation Research

Based on official LobeHub documentation (`lobehub.com/docs`, December 2026):
- [Agent Guide](https://lobehub.com/docs/usage/getting-started/agent)
- [Connectors & Skills](https://lobehub.com/docs/usage/agent/connectors)
- [Memory](https://lobehub.com/docs/usage/getting-started/memory)
- [Resource Library](https://lobehub.com/docs/usage/getting-started/resource)
- [Agent Groups](https://lobehub.com/docs/usage/agent/agent-team)
- [Glossary](https://lobehub.com/docs/glossary)
- [Environment Variables (`DEFAULT_AGENT_CONFIG`)](https://lobehub.com/docs/self-hosting/environment-variables/basic)
- [Feature Development (`LobeAgentConfig`)](https://lobehub.com/docs/development/basic/feature-development) & [Chat API Internals](https://lobehub.com/docs/development/basic/chat-api)

### 2.1 Supported LobeHub Primitives & Mappings

| LobeHub Primitive | Official Behavior | Best Mapping from Freaky Frankenstein / Assistant Needs |
| --- | --- | --- |
| **Agent `systemRole`** | Single persistent system prompt defining expertise, behavior, and communication style (edited in Agent Profile). | Core adapted assistant identity, anti-sycophancy/intellectual friction, anti-echo, anti-slop style rules, banned phrases, adaptive length, and lean brainstorming reasoning rubric. |
| **Model & `LobeAgentConfig.params`** | Per-agent default `provider`, `model`, `temperature`, `top_p`, `presence_penalty`, `frequency_penalty`, `max_tokens`. Model can be switched mid-conversation. | Explicit brainstorming sampling defaults (since source ST JSONs omit sampler params). |
| **Skills (`SKILL.md` + `references/` + `scripts/`)** | Importable via GitHub, URL, or ZIP (`.skill`). Per-agent activation mode: **Pinned** (loaded every turn), **Auto** (discovered & loaded on demand), or **Disabled**. *Boundary:* Skills provide instructions/workflows/references; they do not supply tools or bypass permissions. | Optional selectable brainstorming modes! E.g.: (1) *Structured Scratchpad / Callbacks* workflow, (2) *Multi-Persona Stress-Test / X-Feed Critique*, (3) *Divergent Next-Step Branches (adapted RPG Choices)*, (4) *Human-Factors / VAD Stakeholder Lens*, or (5) *Optional Mature Creative Candor*. |
| **Agent Documents (Built-in `Documents` capability)** | Persistent notes/reports/context that the Agent creates, reads, edits, and manages with adjustable loading rules. Defaults to Agent-level scope, or **linked to the current Topic**. | **Direct architectural replacement for `<internal_states>` (`GM's Notebook` + `Chekhov's Gun` callbacks)!** Stores Constraints `[C]`, Open Threads/Parked Ideas `[T]`, and Open Questions `[Q]` cleanly out-of-band without per-turn chat bloat. |
| **Artifacts (Built-in capability)** | Dedicated preview panel for HTML, React, SVG, dashboards, and interactive diagrams without needing a cloud sandbox. | **Direct upgrade for `👾Pop in Graphics 💻`** (and visual reaction cards) — replaces fragile raw `<!-- GFX_START -->` inline HTML comments. |
| **Memory** | White-box extracted personal context (preferences, role, projects, habits) across conversations; user can inspect/edit/delete entries. | Replaces ST **`Persona Description`** (`personaDescription`) and cross-session `[R]` reminders. |
| **Resource Library (Knowledge Base / RAG)** | Uploaded files chunked and embedded for semantic vector search. | Closest match for ST **Lorebook / World Info** (`worldInfoBefore`/`After`), though semantic RAG differs from ST's deterministic keyword triggers. |
| **Chat Mode vs. Agent Mode** | Per-conversation switch: **Agent mode** enables tools, runtime, skills, documents, and memory; **Chat mode** is plain conversation with fewer tokens and no tool use. | Natural toggle between **lightweight fast brainstorming** (`Chat mode`, analogous to `6 Micro+`) and **deep stateful/tool-assisted exploration** (`Agent mode`, analogous to `5.8 COMPLETE`'s notebook/artifacts). |
| **`openingMessage` & `openingQuestions`** | Custom welcome message + clickable starter prompts on the Agent home screen. | Replaces ST `new_chat_prompt`; can expose one-click brainstorming mode starters (e.g., *"Diverge wildly on an idea"*, *"Tear apart my draft assumption"*, *"Start a tracked brainstorm with a scratchpad"*). |
| **`chatConfig`** | Includes `historyCount`, `enableHistoryCount`, `enableCompressThreshold`, `enableStreaming`, `inputTemplate`. | Replaces ST's context-window management and partially offsets missing history-pruning regexes via automatic context compression. |
| **Native Chain of Thought (Reasoning Stream)** | `fetchSSE` natively streams and renders `reasoning` events separately from final text. | Replaces `R21`/`R22` (`Hapuppy Hide/Delete Thoughts`) and `R07`/`R08` for native reasoning models. |
| **Agent Groups (Optional)** | Multi-agent space with an Orchestrator supporting sequential, parallel, iterative, and debate modes. | Future option if Justin ever wants multi-persona debate brainstorming (not needed for v1). |

### 2.2 Hard Gaps & Adaptation Needs (LobeHub vs. SillyTavern)

1. **No Client-Side Regex Post-Processing Engine:** All 36 ST regex scripts cannot run in LobeHub. Anything depending on regex decoding (`Gemini Money Shot` `$$`), custom tag styling (`Colored Dialogue 2.0`), or `promptOnly` history stripping (`Context Saver`) must be **dropped or re-architected** (using Markdown, Artifacts, and Agent Documents).
2. **No Runtime Macro Engine (`{{setvar}}`, `{{getvar}}`, `{{roll::1d20}}`):** Dynamic macro-assembled templates must be **compiled ahead of time** (in a build/export step) or moved to Skills/tools (e.g., Calculator/Sandbox/MCP if real dice/randomness is ever needed).
3. **No Multi-Role Depth-0 Injection (`role: user, depth: 0` or `role: assistant` pre-history):** LobeHub puts persistent instructions in `systemRole` (and Skills in Agent Mode). SillyTavern's recency trick of injecting 10 `role: user` blocks at `depth: 0` after the user's latest message does not exist as a multi-slot feature.
4. **No 60-Toggle Prompt Manager UI:** Modularity in LobeHub works via **Skills (`Pinned` / `Auto` / `Disabled`)**, **Chat Mode vs. Agent Mode**, **conversational mode commands**, or **separate Agents**.
5. **Semantic RAG ≠ Deterministic Keyword Lorebook:** Resource Library retrieves chunks by vector similarity rather than exact keyword activation + sticky/cooldown turns.

### 2.3 Unresolved Compatibility Questions (For Later Hands-On Validation)

> [!CAUTION]
> Per VAN-68 working boundaries, **no LobeHub installation, account creation, or live testing has been performed yet.** After Justin reviews this proposal and approves testing, validate these specific unknowns:

1. **`chatConfig.inputTemplate` in LobeHub v2:** Does `inputTemplate` still work in both **Agent Mode** and **Chat Mode**, and is it exposed in the Agent Profile UI (not only via `DEFAULT_AGENT_CONFIG`)? If yes, could a minimal `inputTemplate` act as a lightweight depth-0 reminder, or does it clutter the visible user message bubble?
2. **Skill Loading in `Auto` vs. `Pinned` Mode:** How reliably do custom `SKILL.md` packages imported via GitHub/ZIP load on demand (`Auto`) for brainstorming mode switches, and what token overhead do `Pinned` Skills add compared to putting concise mode definitions directly inside `systemRole`?
3. **Agent Documents Loading Rules & Friction:** In **Agent Mode**, does asking the agent to update a topic-linked Agent Document (the adapted `GM's Notebook` scratchpad) require user tool-approval clicks by default, or can it run seamlessly with auto-approval without interrupting conversational flow?
4. **Raw `<think>` Tags & Inline HTML Sanitization:**
   - For models that emit raw `<think>...</think>` text instead of structured reasoning SSE chunks, does LobeHub collapse them automatically or show raw tags?
   - Does LobeHub's Markdown renderer support `<details><summary>` collapsibles cleanly in chat messages (in case any collapsible summary is ever wanted in Chat Mode)?
5. **Telewire vs. Natural Prose Compliance on Target Models:** Does FrankenWIRE/Telewire syntax (`ban X -> Y`) adhere as reliably as readable Markdown bullets on Justin's chosen LobeHub model(s), or does compressed syntax leak telegraphic phrasing into assistant answers?
6. **Agent Import/Export Format in LobeHub v2:** What is the exact current JSON/CLI (`lh`) schema for exporting, importing, and version-controlling custom LobeHub Agents and Skills from [`silly-assistant`](../README.md)?

---

## 3. Bot-Structure Recommendation: One Bot with Selectable Modes vs. Two Configurations

### Recommendation: **Start with ONE Core Brainstorming Bot with Selectable Modes** *(with one clear split condition below)*

#### Why ONE Bot Fits Best
Once RP-only mechanics (`DnD Sim`, `Lust`, `Relationships`, `World Sim`, `POV locks`, `Combat`, `Gemini bypasses`, `36 regexes`) are stripped out, **`5.8 COMPLETE` and `6 Micro+` are NOT two incompatible brainstorming personalities** — they represent two layers of the *same* assistant:
- **Core Layer (Always On — Best of `6 Micro+` + `5.8 COMPLETE`):**
  - Candid, anti-sycophantic, high-agency brainstorming partner (`Realistic NPCs` adapted + `Voice 2.0` anti-therapy-speak/anti-validation + `Anti-Parrot` + `Cinematic Realism` concrete anti-slop + `anaphora` ban + `HQ NPC Genesis` 5-pick anti-cliché trick + lean 3-branch thinking rubric from `BOLT`/`FAST CoT`).
- **Selectable Modes (Natively Supported in LobeHub):**
  1. **Quick / Stateless Ping-Pong Mode** *(captures `6 Micro+`'s fast, low-token feel)* → Switch conversation to **LobeHub Chat Mode** (plain conversation, fewer tokens, zero tool overhead) or keep optional Skills in `Auto`.
  2. **Deep / Stateful Workshop Mode** *(captures `5.8 COMPLETE`'s `GM's Notebook`, `Chekhov` callbacks, `RPG` next-step branches, `Pop-in GFX`, and `X-Feed` multi-persona critique)* → Use **LobeHub Agent Mode** with built-in **Agent Documents** (topic-linked Idea Scratchpad), **Artifacts** (visual diagrams/mockups), and modular **Skills** (`Auto` or `Pinned` as needed), plus conversational triggers (e.g., `/diverge`, `/critique`, `/crowd`, `/scratchpad`, `/steelman`).

#### Exact Limitations & When to Split into TWO Configurations Instead
LobeHub's single-Agent model has two real constraints that **would justify two separate Agent profiles**:
1. **SFW Work Brainstorming vs. Mature / Unfiltered Creative Ideation:** If Justin wants *both* a daily SFW brainstorming assistant AND an explicit/adult-fiction creative ideation variant (preserving `Realism Mode` / `Freaky Mode` candor for adult fiction work), **do NOT mix adult-fiction framing into the daily brainstorming bot.** Keep two distinct Agents so adult framing never bleeds into normal ideation and each Agent can target the right model/provider policy.
2. **Distinct Default Models / Samplers:** LobeHub binds one default `model` + `params` per Agent (though you can switch models per chat). If Justin wants a fast, high-temperature cheap model for rapid Micro ping-pong and a heavyweight reasoning model with Agent Documents for deep workshops without manually switching models/modes every topic, duplicating the Agent into two pre-tuned profiles (`FF Brainstorm — Fast` and `FF Brainstorm — Deep Workshop`) is trivial (`Create Copy` in LobeHub) and avoids toggle friction.

> [!TIP]
> **Decision Prompt for Justin:** Do you want **(A)** 1 unified brainstorming Agent (Fast via Chat Mode + Deep Workshop via Agent Mode/Skills), **(B)** 2 Agents split by **Fast vs. Deep Workshop**, or **(C)** 2 Agents split by **General Brainstorming vs. Mature/Adult Creative Ideation**?

---

## 4. `silly-assistant` Open Spec: Separating Reusable vs. Source-Specific vs. Target-Specific

To ensure [`silly-assistant`](../README.md) grows into a **harness-neutral open specification and repeatable conversion playbook** (not a LobeHub-only or Freaky-Frankenstein-only hack), every finding from this inspection separates cleanly into three layers:

```mermaid
flowchart LR
    S["Source Preset\n(e.g. SillyTavern JSON:\nFreaky Frankenstein)"] --> P["Repeatable Conversion Playbook\n(Audit -> Classify -> Resolve Gaps)"]
    P --> G["Harness-Neutral Open Spec\n(silly-assistant Generic Format)"]
    G --> L["Target Adapter: LobeHub\n(systemRole + Skills + Agent Docs + Artifacts)"]
    G --> H["Future Targets\n(OpenUI, Hermes, Claude/Codex, etc.)"]
```

### Layer 1: Harness-Neutral Generic Agent Spec & Conversion Playbook (`silly-assistant` Core)
Reusable concepts that belong in the open format and repeatable playbook across *any* SillyTavern preset and *any* target harness:
- **Canonical Spec Primitives (IR / Schema):**
  1. `identity` & `intent_mode` (explicit pivot metadata: e.g., `roleplay_sim` → `conversational_assistant`, preventing narrative-prose lock-in).
  2. `behavioral_rules` (first-class declarative categories: `anti_sycophancy`, `anti_echo`, `epistemic_hygiene`, `pacing_and_turn_budget`, `anti_cliche_heuristics`).
  3. `style_constraints` (`banned_phrases[]`, `syntax_bans[]` like tricolons/litotes/apophasis/anaphora, `length_policy`, `authoring_density: prose | telewire`).
  4. `reasoning_rubric` (harness-neutral structured thinking steps, e.g., `diverge_n_and_select`, `assumption_challenge`, `slop_audit` — decoupled from `<think>` regex hacks).
  5. `selectable_modes` / `modules` (named optional capability bundles with `activation: always | on_demand | disabled`, dependencies, and mutual-exclusion groups).
  6. `state_channels` (abstract declaration of persistent session state — e.g., `scratchpad`, `parked_threads`, `user_profile` — without hardcoding HTML `<details>` or ST `{{setvar}}`!).
  7. `visual_output_intents` (abstract capability request for structured visuals/diagrams/cards rather than raw `<!-- GFX_START -->` HTML).
  8. `sampling_profile` (explicit `temperature`, `top_p`, penalties — flagged as `unspecified_in_source` when absent).
  9. `portability_warnings` (explicit audit list of source features requiring macros, regexes, non-system role injections, or provider-specific jailbreaks).
- **Repeatable Conversion Playbook Steps:**
  1. **Full Extraction & Static Audit:** Enumerate every prompt (ordered + unordered), top-level field, macro (`{{setvar}}`/`{{getvar}}`/`{{roll}}`), injection depth/role, and regex script; compute sent-token footprint (stripping comments) and flag orphaned regexes/dead vars/doc drift.
  2. **Semantic Diff (for Multi-Variant Presets):** Compare actual behavior, default flips, and dropped/added rules—never assume "lite/micro" is merely shorter.
  3. **Domain Pivot Classification:** Classify every feature into `Keep As-Is`, `Adapt Principle (Drop RP Skin)`, `Upgrade to Harness Native Capability`, `Optional Mode`, or `Drop` — keeping original defaults strictly separate from human review decisions.
  4. **Capability & Gap Mapping:** Map canonical IR primitives against the target harness's official docs *before* installing or testing; explicitly log unresolved compatibility questions for targeted hands-on verification.
  5. **Compile & Validate:** Compile approved IR to target artifacts (strip/compile macros, replace regex-dependent patterns) and run behavioral validation tests (confirming assistant behavior rather than narrative prose).

### Layer 2: Freaky Frankenstein Source-Specific Decisions (Case Study #1)
Decisions specific to Freaky Frankenstein (`5.8 COMPLETE` & `6 Micro+`):
- Extracting the "FF feel" = **anti-positivity-bias friction (`Realistic NPCs`) + anti-therapy-speak/anti-validation (`Voice 2.0`) + anti-echo (`Anti-Parrot`) + anti-slop syntax (`Cinematic Realism` + `anaphora` ban + `Banned Words`) + 5-pick anti-cliché heuristic (`HQ NPC Genesis`) + 3-branch thinking (`BOLT`/`FAST CoT`)**.
- Retaining `GM's Notebook` (`[R]/[T]/[D]`) and `Chekhov's Gun` callbacks as a lightweight brainstorming scratchpad while dropping `DnD Sim`, `Lust`, `Relationships`, `Agenda`, `World Sim`, `Inventory`, `POV locks`, `Combat`, `SFX`, `Colored Dialogue`, and `Icebreaker`/`Gemini` jailbreaks.
- Reconciling the 7 default flips and latent source bugs between `5.8 COMPLETE` and `6 Micro+`.

### Layer 3: LobeHub Target-Specific Mappings (Target Adapter #1)
Decisions specific to LobeHub v2:
- `identity` + `behavioral_rules` + `style_constraints` + compact `reasoning_rubric` → `LobeAgentConfig.systemRole`.
- `selectable_modes` → LobeHub **Skills (`SKILL.md` with `Pinned`/`Auto`/`Disabled`)** + `openingQuestions` + **Chat Mode vs. Agent Mode**.
- `state_channels` → **Agent Documents** (topic-linked scratchpad) + **Memory** (user preferences) + **Resource Library** (uploaded reference docs).
- `visual_output_intents` → Built-in **Artifacts** capability.
- `reasoning_rubric` display → Native LobeHub **Chain of Thought** SSE rendering.
- `sampling_profile` → `LobeAgentConfig.params`.
- Explicit LobeHub non-mappings: ST `extensions.regex_scripts` (all 36), `{{setvar}}`/`{{getvar}}`/`{{roll}}`, `role: assistant` pre-history injection, and multi-slot `role: user, depth: 0` injection.

---

## 5. Disclosure & Ready-for-Review Checklist

- **Content preservation disclosure:** Both source JSONs contain explicit adult/NSFW directives (`Realism Mode`, `Freaky Mode`, `Gemini NSFW`, `Lust Tracker`, `X Feed` archetypes) and extreme-theme jailbreak preambles (`Icebreaker Test`, `Post-History Instructions`, `Gemini Money Shot`, `Gemini Chad Prompt`). All of them were inspected and inventoried faithfully without silent omission or alteration; none were silently dropped—all proposed Drops/Adaptations await your review decision.
- **No external setup performed:** No LobeHub instance, CLI, or account was installed or created.
- **Next step after your annotations:** Once you mark your `Review Decision`s on the two `01-features-*` inventories and pick the bot structure (1-bot vs. 2-bot) + mature-mode preference, we can capture follow-up implementation/validation tickets and (with your approval) verify the unresolved LobeHub compatibility questions.
